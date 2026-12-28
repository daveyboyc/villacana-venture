const { chromium } = require(require.resolve("playwright", { paths: [process.cwd()] }));
const fs = require("fs");
const poses = {
  inside: [-122.60561, 232.18811, -115.89365, -12],
  outside: [-125.39439, 233.54189, 64.10635, -12],
  low: [-123.1, 232.43, -115.89365, -54],
  wide: [-120.7, 230, -127, -10],
  return: [-117.9, 239.9, -56, -19],
};
const launch = () =>
  chromium.launch({
    executablePath: "/usr/bin/chromium",
    env: { ...process.env, EGL_PLATFORM: "surfaceless", LIBGL_ALWAYS_SOFTWARE: "1", LP_NUM_THREADS: "2" },
    args: process.env.SWIFT
      ? ["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--no-sandbox"]
      : [
          "--use-gl=angle",
          "--use-angle=gl-egl",
          "--ignore-gpu-blocklist",
          "--disable-software-rasterizer",
          "--no-sandbox",
        ],
  });
const output = (id, data) =>
  fs.writeFileSync(__dirname + "/" + id + ".json", JSON.stringify(data, null, 1) + "\n");
const jpg = (id, data) =>
  fs.writeFileSync(__dirname + "/" + id + ".jpg", Buffer.from(data.split(",")[1], "base64"));
const setup = async (browser, errors, touch = false, viewport = { width: 448, height: 268 }) => {
  const p = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch });
  p.setDefaultTimeout(420000);
  p.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url()]);
  });
  return p;
};
module.exports = { poses, launch, output, jpg, setup };
