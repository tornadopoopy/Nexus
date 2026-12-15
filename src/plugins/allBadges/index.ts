/* SPDX-License-Identifier: GPL-3.0-or-later */
import { addProfileBadge, removeProfileBadge, ProfileBadge } from "@api/Badges";
import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";
import { UserStore, React, openModal, Modal } from "@webpack/common";

const previews: ProfileBadge[] = [
    [
        "Discord Staff",
        "5e74e9b61934fc1f67c65515d1f7e60d"
    ],
    [
        "Partner",
        "3f9748e53446a137a052f3454e2de41e"
    ],
    [
        "HypeSquad Events",
        "bf01d1073931f921909045f3a39fd264"
    ],
    [
        "Bug Hunter",
        "2717692c7dca7289b35297368a940dd0"
    ],
    [
        "Bug Hunter Gold",
        "848f79194d4be5ff5f81505cbd0ce1e6"
    ],
    [
        "Bravery",
        "8a88d63823d8a71cd5e390baa45efa02"
    ],
    [
        "Brilliance",
        "011940fd013da3f7fb926e4a1cd2e618"
    ],
    [
        "Balance",
        "3aa41de486fa12454c3761e8e223442e"
    ],
    [
        "Early Supporter",
        "7060786766c9c840eb3019e725d2b358"
    ],
    [
        "Early Verified Bot Developer",
        "6df5892e0f35b051f8b61eace34f4967"
    ],
    [
        "Certified Moderator",
        "fee1624003e2fee35cb398e125dc479b"
    ],
    [
        "Active Developer",
        "6bdc42827a38498929a4920da12695d9"
    ],
    [
        "Nitro",
        "2ba85e8026a8614b640c2837bcdfe21b"
    ],
    [
        "Server Booster",
        "51040c70d4f20a921ad6674ff86fc95c"
    ],
    [
        "Originally Known As",
        "6de6d34650760ba5551a79732e98ed60"
    ]
].map(([name, hash], index) => ({
    id: "nexus_preview_" + index,
    name: name + " (Preview)",
    description: name + " — local preview only",
    infoLabel: "Nexus Preview",
    iconSrc: "https://cdn.discordapp.com/badge-icons/" + hash + ".png",
    shouldShow: ({ userId }) => userId === UserStore.getCurrentUser()?.id
}));

const settings = definePluginSettings({
    layout: { type: OptionType.STRING, description: "Local badge layout", default: "" }
});

function getLayout(): { order: string[]; hidden: string[] } {
    const ids = previews.map(b => b.id);
    try {
        const saved = JSON.parse(settings.store.layout || "{}");
        const order = Array.isArray(saved.order) ? [...new Set<string>(saved.order.filter((id: string) => ids.includes(id)))] : [];
        return { order: [...order, ...ids.filter(id => !order.includes(id))], hidden: Array.isArray(saved.hidden) ? saved.hidden.filter((id: string) => ids.includes(id)) : [] };
    } catch {
        return { order: ids, hidden: [] };
    }
}

const group: ProfileBadge = {
    id: "nexus_preview_group",
    shouldShow: ({ userId }) => userId === UserStore.getCurrentUser()?.id,
    getBadges() {
        const { order, hidden } = getLayout();
        return order.filter(id => !hidden.includes(id)).map(id => previews.find(b => b.id === id)!);
    }
};

function openEditor() {
    openModal(props => React.createElement(Modal, { ...props, title: "Customize Nexus preview badges" }, React.createElement(Editor)));
}

function Editor() {
    const [layout, setLayout] = React.useState(getLayout);
    const save = (next: ReturnType<typeof getLayout>) => {
        settings.store.layout = JSON.stringify(next);
        setLayout(next);
    };
    return React.createElement("div", { style: { padding: 20, display: "grid", gap: 8 } },
        React.createElement("p", null, "Local previews only. Reopen your profile to refresh."),
        ...layout.order.map((id, i) => {
            const badge = previews.find(b => b.id === id)!;
            const move = (delta: number) => {
                const order = [...layout.order];
                [order[i], order[i + delta]] = [order[i + delta], order[i]];
                save({ ...layout, order });
            };
            return React.createElement("div", { key: id, style: { display: "flex", alignItems: "center", gap: 10 } },
                React.createElement("img", { src: badge.iconSrc, width: 24, height: 24 }),
                React.createElement("span", { style: { flex: 1 } }, badge.name),
                React.createElement("button", { disabled: i === 0, onClick: () => move(-1) }, "↑"),
                React.createElement("button", { disabled: i === layout.order.length - 1, onClick: () => move(1) }, "↓"),
                React.createElement("button", { onClick: () => save({ ...layout, hidden: layout.hidden.includes(id) ? layout.hidden.filter(x => x !== id) : [...layout.hidden, id] }) }, layout.hidden.includes(id) ? "Show" : "Hide")
            );
        }),
        React.createElement("button", { onClick: () => save({ order: previews.map(b => b.id), hidden: [] }) }, "Reset")
    );
}

export default definePlugin({
    name: "AllBadges",
    description: "Preview classic Discord badges on your own profile locally. Does not grant badges or privileges.",
    authors: [{ name: "Nexus contributors", id: 0n }],
    dependencies: ["BadgeAPI"],
    settings,
    settingsAboutComponent: () => React.createElement("button", { onClick: openEditor }, "Customize preview badges"),
    start() {
        for (const badge of previews) badge.onClick = openEditor;
        addProfileBadge(group);
    },
    stop() {
        removeProfileBadge(group);
    }
});
