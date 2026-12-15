/* SPDX-License-Identifier: GPL-3.0-or-later */
import { addProfileBadge, removeProfileBadge, ProfileBadge } from "@api/Badges";
import definePlugin from "@utils/types";
import { UserStore, React } from "@webpack/common";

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

// One custom badge component prevents the native badge count limit from
// counting each local preview separately.
const group: ProfileBadge = {
    id: "nexus_preview_group",
    key: "Nexus preview badges",
    shouldShow: ({ userId }) => userId === UserStore.getCurrentUser()?.id,
    component: () => React.createElement("div", {
        style: { display: "flex", flexWrap: "wrap", gap: 4, width: 180, maxWidth: "100%", alignItems: "center" },
        "aria-label": "Nexus local preview badges"
    }, ...previews.map(badge => React.createElement("img", {
        key: badge.id,
        src: badge.iconSrc,
        alt: badge.description,
        title: badge.description,
        style: { width: 22, height: 22, objectFit: "contain", flexShrink: 0 }
    })))
};

export default definePlugin({
    name: "AllBadges",
    description: "Display classic Discord badge previews in a wrapping grid on your own profile. Local only; no privileges granted.",
    authors: [{ name: "Nexus contributors", id: 0n }],
    dependencies: ["BadgeAPI"],
    start() {
        addProfileBadge(group);
    },
    stop() {
        removeProfileBadge(group);
    }
});
