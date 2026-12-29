const messages = [
  ["Chat", "Lab", "Mira"],
  ["Chat", "Lab", "Kai"],
  ["Chat", "Press", "Mira"],
  ["Forum", "Lab", "Mira"],
  ["Chat", "Lab", "Mira"],
  ["Forum", "Press", "Kai"],
];
function calculate(scope, count = 6) {
  const modes = new Map([
    ["main", []],
    ["per-peer", [2]],
    ["per-channel-peer", [0, 2]],
    ["per-account-channel-peer", [1, 0, 2]],
  ]);
  if (!modes.has(scope) || !Number.isInteger(count) || count < 1 || count > messages.length)
    throw new RangeError("Choose a scope and message count");
  const groups = new Map();
  const rows = messages.slice(0, count);
  rows.forEach((row, i) => {
    const key =
      modes
        .get(scope)
        .map((k) => row[k])
        .join(" / ") || "Main";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(i + 1);
  });
  return { rows, groups: [...groups], count: groups.size };
}
if (typeof module !== "undefined") module.exports = { calculate };
