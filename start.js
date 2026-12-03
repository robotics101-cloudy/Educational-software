const { spawn, spawnSync } = require("node:child_process");
const { existsSync, copyFileSync } = require("node:fs");
const { join } = require("node:path");
const root = __dirname;
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function runSetup(args) {
  const result = spawnSync(npm, args, { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!existsSync(join(root, ".env"))) {
  copyFileSync(join(root, ".env.example"), join(root, ".env"));
  console.log("Created .env from .env.example. Change SESSION_SECRET before deployment.");
}

console.log("Installing project dependencies…");
runSetup(["install"]);
console.log("Preparing and seeding the local database…");
runSetup(["run", "db:setup"]);
console.log("Starting TypePath at http://localhost:3000");

const server = spawn(npm, ["run", "dev"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
server.on("error", (error) => {
  console.error("Could not start the TypePath development server.", error);
  process.exitCode = 1;
});
server.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
