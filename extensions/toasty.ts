import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join } from "node:path";

const TITLE = "Pi";
const READY_MESSAGE = "Ready for input";
const ICON_PATH = join(homedir(), ".pi", "agent", "icons", "pi-logo.png");

function formatProjectName(cwd: string): string {
	const name = basename(cwd.replace(/[\\/]+$/, ""));
	if (!name) return "Project";
	return name.charAt(0).toUpperCase() + name.slice(1);
}

function formatMessage(cwd: string): string {
	return `${READY_MESSAGE} — ${formatProjectName(cwd)}`;
}

function notifyDone(title: string, message: string): void {
	try {
		const args = [message, "-t", title];
		if (existsSync(ICON_PATH)) args.push("-i", ICON_PATH);

		const child = spawn("toasty", args, {
			detached: true,
			stdio: "ignore",
			windowsHide: true,
		});

		child.on("error", () => {
			// Ignore missing-path/process launch failures.
		});
		child.unref();
	} catch {
		// Ignore synchronous spawn failures.
	}
}

export default function toastyExtension(pi: ExtensionAPI) {
	pi.on("agent_end", async (_event, ctx) => {
		setTimeout(() => {
			if (!ctx.isIdle() || ctx.hasPendingMessages()) return;
			notifyDone(TITLE, formatMessage(ctx.cwd));
		}, 0);
	});
}
