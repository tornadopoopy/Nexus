/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2023 Vendicated and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import "./checkNodeVersion.js";
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, writeFileSync, unlinkSync, rmdirSync, renameSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

if (process.platform !== "win32" || !process.env.LOCALAPPDATA) throw Error("Nexus installer supports Windows Canary only.");
const root = join(process.env.LOCALAPPDATA, "DiscordCanary");
if (!existsSync(root) || realpathSync(root).toLowerCase() !== resolve(root).toLowerCase()) throw Error("Canary installation not found or redirected.");
const args = process.argv.slice(process.argv.indexOf("--") + 1);
const uninstall = args.includes("--uninstall");
if (!uninstall && !args.includes("--install")) throw Error("Use pnpm inject or pnpm uninject.");
const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const patcher = join(dist, "patcher.js");
if (!uninstall && !existsSync(patcher)) throw Error("Run pnpm build first.");
const versions = readdirSync(root).filter(v => /^app-\d+(\.\d+)+$/.test(v));
let changed = 0;
for (const version of versions) {
    const resources = join(root, version, "resources");
    if (!existsSync(resources) || realpathSync(resources).toLowerCase() !== resolve(resources).toLowerCase()) continue;
    const appDir = join(resources, "app");
    const marker = join(appDir, ".nexus-owned");
    const original = join(resources, "app.asar");
    const backup = join(resources, "_app.asar");
    if (existsSync(appDir)) {
        if (realpathSync(appDir).toLowerCase() !== resolve(appDir).toLowerCase() || !existsSync(marker) || readFileSync(marker,"utf8") !== "Nexus Canary") continue;
        if (uninstall) {
            if (existsSync(backup)) {
                if (existsSync(original)) throw Error("Both archives exist; refusing to overwrite either.");
                renameSync(backup, original);
            }
            for (const name of ["index.js","package.json",".nexus-owned"]) if (existsSync(join(appDir,name))) unlinkSync(join(appDir,name));
            if (!readdirSync(appDir).length) rmdirSync(appDir);
            changed++;
        }
        if (!uninstall && existsSync(original) && !existsSync(backup)) { renameSync(original, backup); changed++; }
        continue;
    }
    if (uninstall || !existsSync(join(resources,"app.asar")) || existsSync(join(resources,"_app.asar"))) continue;
    mkdirSync(appDir);
    writeFileSync(marker,"Nexus Canary",{flag:"wx"});
    writeFileSync(join(appDir,"package.json"),JSON.stringify({name:"nexus-canary",main:"index.js"}),{flag:"wx"});
    writeFileSync(join(appDir,"index.js"),'process.env.DISABLE_UPDATER_AUTO_PATCHING="1"; require('+JSON.stringify(patcher)+');',{flag:"wx"});
    renameSync(original, backup);
    changed++;
}
// Preserve the original icon and only replace it with an explicitly supplied Nexus asset.
const icon = join(root, "app.ico");
const iconBackup = join(root, "app.ico.nexus-backup");
const nexusIcon = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "nexus.ico");
if (uninstall && existsSync(iconBackup)) {
    renameSync(iconBackup, icon);
} else if (!uninstall && existsSync(nexusIcon) && existsSync(icon)) {
    const data = readFileSync(nexusIcon);
    if (data.length < 22 || data.readUInt32LE(0) !== 0x00010000) throw Error("Invalid Nexus icon.");
    if (!existsSync(iconBackup)) writeFileSync(iconBackup, readFileSync(icon), { flag: "wx" });
    writeFileSync(icon, data);
} else if (!uninstall && !existsSync(nexusIcon)) {
    console.log("Optional Nexus icon not found at assets/nexus.ico; leaving Canary icon unchanged.");
}
console.log("Nexus Canary: "+changed+" installation(s) changed. Restart Canary. Existing third-party patches were skipped.");
