export function matches(categories: string, choice: string) {
  return choice === "All" || categories.split(" ").includes(choice);
}
export function progress(tasks: { hours: number; weight: number }[]) {
  const total = tasks.reduce((n, t) => n + t.hours, 0);
  const done = tasks.reduce((n, t) => n + t.hours * t.weight, 0);
  return {
    total,
    remaining: total - done,
    percent: total ? Math.round((done / total) * 100) : 0,
  };
}
export const commands = {
  help: "help · ls · whoami · interests · projects · cd <route> · open <route> · theme · clear · meow",
  ls: "experience/ projects/ skills/ about/ playground/ archive/",
  whoami: "Nicole McCormack — software developer, musician, curious human.",
  interests: "Music, tennis, climbing, neuroscience, puzzles, books and games.",
  projects:
    "Assignment Tracker, AdaptivPush, MCU Movie Tracker, API experiments.",
  meow: "ฅ^•ﻌ•^ฅ  meow.",
};
export function navigate(input: string) {
  const match =
    /^(?:open|cd) +\/?(experience|projects|skills|about|playground|archive|resume|contact|notebook|changelog)\/?$/.exec(
      input,
    );
  return match ? "/" + match[1] + "/" : null;
}
