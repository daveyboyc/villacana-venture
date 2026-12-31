const { spawn, execFileSync } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");

function limit(name, fallback) {
  const ms = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(ms) || ms < 1 || ms > 2147483647)
    throw Error(name + " must be a positive integer up to 2147483647 ms");
  return ms;
}
const stageLimit = () => limit("PRESUBMIT_STAGE_TIMEOUT_MS", 60 * 60_000);
const browserLimit = () => Math.min(stageLimit(), limit("PRESUBMIT_BROWSER_TIMEOUT_MS", 15 * 60_000));

// Playwright starts Chromium in a separate process group. Remember descendant
// groups before TERM can orphan them, even if the stage leader exits promptly.
async function terminate(pid) {
  const groups = new Set([pid]);
  try {
    const rows = execFileSync("ps", ["-A","-o","pid=,ppid=,pgid="], {encoding:"utf8",timeout:1000,killSignal:"SIGKILL"});
    const children = new Map();
    for (const row of rows.trim().split("\n")) {
      const [child,parent,group] = row.trim().split(/\s+/).map(Number);
      if (!children.has(parent)) children.set(parent, []);
      children.get(parent).push({child,group});
    }
    const tree = new Set([pid]);
    for (const parent of tree) for (const {child,group} of children.get(parent) || []) {
      tree.add(child);
      if (child === group) groups.add(group);
    }
  } catch (e) { console.error("Cannot list detached descendants",e.message); }
  function send(target, signal) {
    try { process.kill(target,signal); }
    catch (e) { if (e.code !== "ESRCH") console.error(e.message); }
  }
  // Let the probe close Vite and Playwright before stopping their helpers.
  send(pid,"SIGTERM");
  await delay(500);
  for (const group of groups) send(-group,"SIGTERM");
  await delay(500);
  for (const group of groups) send(-group,"SIGKILL");
}

async function bounded(command, {cwd, stdio = "inherit", ms = stageLimit()} = {}) {
  if (process.platform === "win32") throw Error("Process group cleanup requires POSIX");
  const child = spawn(command[0],command.slice(1),{cwd,stdio,detached:true});
  let stdout = "", timer;
  child.stdout?.setEncoding("utf8").on("data",data => { stdout += data; });
  try {
    return await new Promise((done,reject) => {
      let timedOut = false;
      timer = setTimeout(async () => {
        timedOut = true;
        await terminate(child.pid);
        child.stdout?.destroy();
        child.unref();
        reject(Error(command[0]+" timed out after "+ms+" ms"));
      },ms);
      child.once("error",reject);
      child.once("close",(code,signal) => {
        if (timedOut) return;
        if (signal) reject(Error("Terminated by "+signal));
        else done({code,stdout});
      });
    });
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { bounded, browserLimit };
