import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("frontend/package.json", "utf8"));
const scripts = pkg.scripts || {};
const expectedPostinstall =
  "if [ -d ../.git ]; then mkdir -p ../.git/hooks && cp ../scripts/pre-commit-hook.sh ../.git/hooks/pre-commit && chmod +x ../.git/hooks/pre-commit; fi";

for (const hook of ["preinstall", "install", "postinstall"]) {
  if (scripts[hook]) {
    if (hook !== "postinstall" || scripts[hook] !== expectedPostinstall) {
      process.stderr.write(
        `ERROR: Unexpected lifecycle script "${hook}": ${scripts[hook]}\n`
      );
      process.exit(1);
    }
  }
}

process.stdout.write("Lifecycle script audit passed.\n");
