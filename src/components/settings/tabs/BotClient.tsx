/* SPDX-License-Identifier: GPL-3.0-or-later */
import { Card } from "@components/Card";
import { NexusBotIcon } from "@components/Icons";
import { Heading } from "@components/Heading";
import { Link } from "@components/Link";
import { Margins } from "@components/margins";
import { Paragraph } from "@components/Paragraph";
import { SettingsTab, wrapTab } from "@components/settings/tabs/BaseTab";

const release = "https://github.com/tornadopoopy/NexusBotClient/releases";
const packages = [
    ["Windows x64", "For most Intel and AMD 64-bit PCs · 137 MB", "Nexus.Bot.Client-win-x64.exe"],
    ["Windows ARM64", "For ARM-based Windows PCs · 132 MB", "Nexus.Bot.Client-win-arm64.exe"],
    ["Windows combined installer", "Larger Windows installer · 268 MB", "Nexus.Bot.Client-win.exe"]
];

function BotClient() {
    return (
        <SettingsTab>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "24px 20px", borderRadius: 12, background: "linear-gradient(120deg, #39265c, #211b35)", color: "#fff", marginBottom: 16 }}>
                <NexusBotIcon width={48} height={48} />
                <div><h2 style={{ fontSize: 24, fontWeight: 700 }}>Nexus Bot Client</h2><span>Windows · Version 1.0.0</span></div>
            </div>
            <Paragraph className={Margins.bottom20}>Download the separate bot client for Windows. These links open GitHub downloads; nothing is installed automatically.</Paragraph>
            {packages.map(([name, description, file]) => (
                <Card key={file} className={Margins.bottom8}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, padding: 16 }}>
                        <div style={{ flex: "1 1 200px" }}>
                            <Heading className={Margins.bottom8}>{name}</Heading>
                            <Paragraph>{description}</Paragraph>
                        </div>
                        <a href={release + "/download/v1.0.0/" + file} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#7250ba", color: "#fff", borderRadius: 6, padding: "10px 16px", fontWeight: 600, textDecoration: "none" }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>Download .exe
                        </a>
                    </div>
                </Card>
            ))}
            <Paragraph><Link href={release}>All releases and newer versions</Link></Paragraph>
            <Paragraph>Use only your own bot token. Never share it. Third-party clients may be subject to Discord platform restrictions.</Paragraph>
        </SettingsTab>
    );
}

export default wrapTab(BotClient, "Bot Client");
