/* SPDX-License-Identifier: GPL-3.0-or-later */
import { Card } from "@components/Card";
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
            <Heading className={Margins.bottom8}>Nexus Bot Client</Heading>
            <Paragraph className={Margins.bottom20}>Download the separate bot client for Windows. These links open GitHub downloads; nothing is installed automatically.</Paragraph>
            {packages.map(([name, description, file]) => (
                <Card key={file} className={Margins.bottom8}>
                    <Heading>{name}</Heading>
                    <Paragraph>{description}</Paragraph>
                    <Paragraph><Link href={release + "/download/v1.0.0/" + file}>Download .exe</Link></Paragraph>
                </Card>
            ))}
            <Paragraph><Link href={release}>All releases and newer versions</Link></Paragraph>
            <Paragraph>Use only your own bot token. Never share it. Third-party clients may be subject to Discord platform restrictions.</Paragraph>
        </SettingsTab>
    );
}

export default wrapTab(BotClient, "Bot Client");
