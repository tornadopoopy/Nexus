/* SPDX-License-Identifier: GPL-3.0-or-later */

import { Card } from "@components/Card";
import { Heading } from "@components/Heading";
import { Link } from "@components/Link";
import { Margins } from "@components/margins";
import { Paragraph } from "@components/Paragraph";
import { SettingsTab, wrapTab } from "@components/settings/tabs/BaseTab";

function Credits() {
    return (
        <SettingsTab>
            <Heading className={Margins.bottom8}>About Nexus</Heading>
            <Paragraph className={Margins.bottom20}>Nexus is an independent fork of Vencord for Discord Canary. It is not affiliated with Discord or the upstream Vencord project.</Paragraph>
            <Card>
                <Heading className={Margins.bottom8}>Original Vencord developers</Heading>
                <Paragraph>Vendicated, Megumin, and all Vencord contributors. Thank you for creating the plugin framework, settings, themes, and tools that make Nexus possible.</Paragraph>
                <Paragraph className={Margins.top8}><Link href="https://github.com/Vendicated/Vencord">Original Vencord repository</Link></Paragraph>
                <Paragraph><Link href="https://github.com/Vendicated/Vencord/graphs/contributors">Vencord contributors</Link></Paragraph>
            </Card>
            <Heading className={Margins.top20}>Nexus</Heading>
            <Paragraph>Maintained by Tornado and Nexus contributors.</Paragraph>
            <Paragraph><Link href="https://github.com/tornadopoopy/Nexus">Nexus source code</Link></Paragraph>
            <Heading className={Margins.top20}>License</Heading>
            <Paragraph>Nexus retains Vencord's GNU General Public License, version 3 or later, and upstream copyright notices.</Paragraph>
            <Paragraph><Link href="https://www.gnu.org/licenses/gpl-3.0.html">Read the GPL-3.0 license</Link></Paragraph>
            <Heading className={Margins.top20}>AI assistance</Heading>
            <Paragraph>This was made with ChatGPT, so you can uninstall if you're not an AI fan!</Paragraph>
        </SettingsTab>
    );
}

export default wrapTab(Credits, "Credits");
