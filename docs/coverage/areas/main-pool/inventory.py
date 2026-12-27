"""Preserve the D area ledger and append unsigned triage. Run after D and capture.cjs."""
from collections import Counter
import json
from pathlib import Path

area = Path(__file__).parent
report = json.loads(Path("layout-checks.local/coverage/main-pool.json").read_text())
assert report["valid"] and report["summaries"][0]["area"] == "main-pool"
context = set(json.loads((area / "travel.json").read_text())["samples"]["context"])
map_data = json.loads(Path("public/map/skeleton.json").read_text())
buildings = {b["id"]: b for b in map_data["buildings"]}


def inspect(row):
    key = row["id"].split(":")[-1]
    if row["kind"] == "building":
        row["floors"] = buildings[key]["floors"]
        if key in context:
            return "P2 mass only", "P2/context.ts, P2/houses.ts"
        if not row["floors"]:
            return "check non-standing", "registry outline, retain until review"
        return "no P2 name match", "inspect neighbouring builds"
    if key in ("main", "toddler", "main-pool-deck-band", "main-pool-deck-tiles"):
        return "missing in P2", "deck"
    if key in ("enrique-shop-front", "enrique-step-finish"):
        return "missing in P2", "stairs"
    if key in ("lawn-bollards-bins", "clubhouse-front", "lawn-east-path", "jorge-lane-lawn-palm"):
        return "missing in P2", "lawn"
    if "objects.json:" in row["id"]:
        return "unmatched prop", "deck, stairs, lawn, reverse"
    if key in ("main-lawn", "lawn-strip-guillermo", "lawn-kiosk-plain", "lawn-white-rooms", "lawn-sea-hedge", "picasso-lawn-wall"):
        return "unverified backing", "P2/index.ts, P2/context.ts"
    if key in ("guillermo-beach-gate", "guillermo-ramp-wall", "main-pool-lawn-railing"):
        return "protected boundary", "P2/index.ts, src/seafront-fence.ts"
    if key.startswith("lawn-"):
        return "partial surface", "P2/context.ts"
    if key in ("sea", "barraka"):
        return "protected coast", "B3, P2/index.ts"
    if "picasso" in key:
        return "shared approach", "X3/architecture.ts, P2/context.ts, P2/details.ts"
    if "jorge" in key or key == "guillermo":
        return "shared approach", "J2/index.ts"
    return "outside deck", "whole-resort street reconciliation"


ledger = {k: report[k] for k in ("version", "revision", "inputs", "inventory", "fingerprint", "datum", "summaries")}
ledger["records"] = report["records"]
for row in ledger["records"]:
    if row["category"] == "feature":
        row["observation"], row["check"] = inspect(row)
ledger["observations"] = Counter(r["observation"] for r in ledger["records"] if "observation" in r)
# One line per record keeps the complete component export diffable.
rows = ledger.pop("records")
with (area / "inventory.json").open("w") as out:
    out.write(json.dumps(ledger, indent=2)[:-2] + ',\n  "records": [\n')
    out.write(",\n".join("    " + json.dumps(row, ensure_ascii=False) for row in rows))
    out.write("\n  ]\n}\n")
print(ledger["observations"])
