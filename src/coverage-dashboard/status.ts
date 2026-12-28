declare const __COVERAGE_CURRENT__: boolean;
export const current = __COVERAGE_CURRENT__;

type Status =
  | "green"
  | "orange"
  | "red"
  | "lock"
  | "blue"
  | "yellow"
  | "unknown";

// Retain the archived observation in the snapshot even when the map must hatch it.
export function accessStatus(row: { access: string }): Status {
  if (!current) return "unknown";
  switch (row.access) {
    case "green":
    case "red":
    case "orange":
    case "lock":
      return row.access;
    default:
      return "unknown";
  }
}

export function finishStatus(row: {
  finish: string;
  finishStatus?: string;
}): Status {
  if (!current) return "unknown";
  const rating = row.finishStatus ?? row.finish;
  switch (rating) {
    case "green":
    case "red":
    case "yellow":
    case "blue":
      return rating;
    default:
      return "unknown";
  }
}
