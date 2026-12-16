import {execFileSync} from "node:child_process";
import {cpSync, mkdirSync, mkdtempSync, rmSync} from "node:fs";
import {join, resolve} from "node:path";
import {arch, platform} from "node:process";
import packageJson from "../package.json" with {type: "json"};

const target = `${platform}-${arch}`;
const adapterName = platform === "win32" ? "codex-acp.exe" : "codex-acp";
const adapter = `dist/bin/codex-acp-${arch}-${platform === "win32" ? "windows.exe" : platform}`;
const runtime = `node_modules/@openai/codex-${target}/vendor`;
const output = resolve("dist/release");
const archive = join(output, `codex-acp-app-server-${packageJson.version}-${target}.tar.gz`);

if (platform === "darwin") {
    execFileSync("codesign", ["--force", "--sign", "-", adapter]);
    execFileSync("codesign", ["--verify", "--strict", adapter]);
}

mkdirSync(output, {recursive: true});
const staging = mkdtempSync(join(output, ".staging-"));
try {
    cpSync(adapter, join(staging, adapterName));
    cpSync(runtime, join(staging, "codex-runtime"), {recursive: true});
    execFileSync("tar", ["-czf", archive, "-C", staging, adapterName, "codex-runtime"], {stdio: "inherit"});
} finally {
    rmSync(staging, {recursive: true, force: true});
}
