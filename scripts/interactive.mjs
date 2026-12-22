// Interactive profile engine: tic-tac-toe, driven by GitHub issues.
//
//   node scripts/interactive.mjs issues   apply every open move
//   node scripts/interactive.mjs reply    comment on and close the issues just applied
//   node scripts/interactive.mjs render   redraw the board from data/state.json
//
// Visitor text never reaches a shell: issues are read as JSON through `gh`.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const REPO = process.env.GITHUB_REPOSITORY || "tejas-52/tejas-52";
const OWNER = REPO.split("/")[0];
const STATE_FILE = "data/state.json";
const README_FILE = "README.md";
const REPLIES_FILE = path.join(process.env.RUNNER_TEMP || os.tmpdir(), "profile-replies.json");
const PROFILE_URL = `https://github.com/${OWNER}`;

const gh = (args) => execFileSync("gh", args, { encoding: "utf8" });
const readState = () => JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
const writeState = (s) => fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 2) + "\n");

function issueUrl(title, body) {
  return `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

function replaceSection(readme, name, content) {
  const start = `<!-- ${name}:START -->`;
  const end = `<!-- ${name}:END -->`;
  const i = readme.indexOf(start);
  const j = readme.indexOf(end);
  if (i < 0 || j < i) throw new Error(`README is missing the ${name} markers`);
  return readme.slice(0, i + start.length) + "\n" + content + "\n" + readme.slice(j);
}

// ---------- tic-tac-toe ----------
const CELLS = ["A1", "B1", "C1", "A2", "B2", "C2", "A3", "B3", "C3"]; // column letter, row number
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = (b) => {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  return b.every(Boolean) ? "draw" : null;
};

function minimax(b, turn) {
  const w = winner(b);
  if (w === "O") return { score: 1 };
  if (w === "X") return { score: -1 };
  if (w === "draw") return { score: 0 };
  let best = { score: turn === "O" ? -2 : 2 };
  b.forEach((v, i) => {
    if (v) return;
    b[i] = turn;
    const { score } = minimax(b, turn === "O" ? "X" : "O");
    b[i] = "";
    if (turn === "O" ? score > best.score : score < best.score) best = { score, move: i };
  });
  return best;
}

function botMove(b) {
  const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  // Beatable on purpose: plays the perfect move 70% of the time.
  if (Math.random() < 0.7) return minimax([...b], "O").move;
  return free[Math.floor(Math.random() * free.length)];
}

function playTtt(state, user, cellRaw) {
  const t = state.ttt;
  const cell = (cellRaw || "").toUpperCase().trim();
  const idx = CELLS.indexOf(cell);
  if (idx < 0) return `That isn't a square on the board. Pick one from the [board on my profile](${PROFILE_URL}).`;
  if (t.board[idx]) return `Square **${cell}** is already taken. Pick an empty one on the [board](${PROFILE_URL}).`;

  t.board[idx] = "X";
  let msg = `You played **${cell}**.`;
  let end = winner(t.board);
  let botCell = null;
  if (!end) {
    const m = botMove(t.board);
    t.board[m] = "O";
    botCell = CELLS[m];
    msg += ` I answered with **${botCell}**.`;
    end = winner(t.board);
  }
  t.recent.unshift({ user, cell, bot: botCell });
  t.recent = t.recent.slice(0, 5);

  if (end) {
    if (end === "X") { t.score.humans++; t.lastResult = `🎉 @${user} beat the bot!`; msg += " **You won!** 🎉"; }
    else if (end === "O") { t.score.bot++; t.lastResult = `🤖 The bot won against @${user}.`; msg += " **The bot won this one.** 🤖"; }
    else { t.score.draws++; t.lastResult = `🤝 Draw, finished by @${user}.`; msg += " **It's a draw.** 🤝"; }
    t.board = Array(9).fill("");
    msg += " A new game has started.";
  }
  return msg + ` [Back to the board](${PROFILE_URL})`;
}

function renderTtt(state) {
  const t = state.ttt;
  const sym = (v, i) => {
    if (v === "X") return "❌";
    if (v === "O") return "⭕";
    return `[⬜](${issueUrl(`ttt|move|${CELLS[i]}`, "Just click **Create** to play this move. You don't need to write anything.\n\nThe bot replies within about a minute.")})`;
  };
  const rows = [0, 1, 2].map((r) =>
    `| **${r + 1}** | ${[0, 1, 2].map((c) => sym(t.board[r * 3 + c], r * 3 + c)).join(" | ")} |`);
  const recent = t.recent.length
    ? t.recent.map((m) => `@${m.user} → ${m.cell}${m.bot ? ` (bot → ${m.bot})` : ""}`).join(" · ")
    : "No moves yet. Be the first!";
  return [
    "<div align=\"center\">",
    "",
    "| | A | B | C |",
    "|:-:|:-:|:-:|:-:|",
    ...rows,
    "",
    "You're ❌. **Click any ⬜ to play**, and the bot (⭕) answers within about a minute.",
    "",
    t.score.humans + t.score.bot + t.score.draws
      ? `**Score:** Visitors ${t.score.humans} · Bot ${t.score.bot} · Draws ${t.score.draws}`
      : "**No one has finished a game yet.** Can you be the first to beat the bot?",
    t.lastResult ? `<br/>Last game: ${t.lastResult}` : "",
    "",
    `<sub>Recent moves: ${recent}</sub>`,
    "",
    "</div>",
  ].join("\n");
}

// ---------- main ----------
function renderAll(state, readme) {
  readme = replaceSection(readme, "TTT", renderTtt(state));
  return readme;
}

const mode = process.argv[2];

if (mode === "issues") {
  const state = readState();
  const issues = JSON.parse(gh(["issue", "list", "--repo", REPO, "--state", "open", "--limit", "100",
    "--json", "number,title,body,author,createdAt"]))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const replies = [];
  for (const issue of issues) {
    const [kind, ...rest] = issue.title.trim().split("|");
    const user = issue.author?.login;
    if (!user || issue.author?.is_bot) continue;
    let reply;
    switch (kind.toLowerCase()) {
      case "ttt": reply = playTtt(state, user, rest[1]); break;
      default: continue; // an ordinary issue: leave it alone
    }
    replies.push({ number: issue.number, body: `Hi @${user}! ${reply}` });
  }
  writeState(state);
  fs.writeFileSync(README_FILE, renderAll(state, fs.readFileSync(README_FILE, "utf8")));
  fs.writeFileSync(REPLIES_FILE, JSON.stringify(replies));
  console.log(`Applied ${replies.length} interactive issue(s).`);
} else if (mode === "reply") {
  const replies = fs.existsSync(REPLIES_FILE) ? JSON.parse(fs.readFileSync(REPLIES_FILE, "utf8")) : [];
  for (const r of replies) {
    gh(["issue", "close", String(r.number), "--repo", REPO, "--comment", r.body]);
  }
  console.log(`Replied to ${replies.length} issue(s).`);
} else if (mode === "render") {
  fs.writeFileSync(README_FILE, renderAll(readState(), fs.readFileSync(README_FILE, "utf8")));
  console.log("README re-rendered from state.");
} else {
  console.error("Usage: node scripts/interactive.mjs issues|reply|render");
  process.exit(1);
}
