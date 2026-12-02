import { image, remoteImage } from "@/lib/media";
import type { Project } from "../types";

// Gameplay screenshots from the POK Steam page.
const STEAM = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4513280";
const shot = (hash: string, alt: string) =>
  remoteImage(`${STEAM}/${hash}/ss_${hash}.1920x1080.jpg`, alt, 1920, 1080);

const keyArt = image(
  "/media/pok/key-art.webp",
  "POK key art: a ballplayer leaps across the stone court while her rival sits by the ball, a giant skull-masked god looming over them, with the green POK logo in the corner.",
);

export const pok: Project = {
  slug: "pok",
  title: "POK",
  year: "2025–",
  period: "Aug 2025 – present",
  studio: "Jolsom Games",
  role: "Game Director & Lead Unity Developer",
  pitch:
    "A competitive 3D arcade sports game inspired by the ancient Mesoamerican ball game, for PC, Xbox and mobile.",
  summary:
    "My studio’s first game: 1v1 and 2v2 arcade sports with fighting mechanics, inspired by the Mesoamerican ball game.",
  platforms: ["PC (Steam)", "Xbox", "Mobile"],
  stack: ["Unity", "C#", "Photon Fusion", "PlayFab"],
  built: [
    "Online multiplayer with **Photon Fusion** and **PlayFab**: leaderboards and cross-progression.",
    "Stylized ball physics and a tunable shot system.",
    "Utility AI opponents.",
    "Core gameplay systems, technical architecture and development constraints, while staying hands-on in Unity.",
    "Leading a 10-person team across production, programming, game design, art, audio and narrative.",
  ],
  links: [
    { label: "Steam", href: "https://store.steampowered.com/app/4513280/POK", kind: "steam" },
  ],
  keyArt,
  hero: keyArt,
  sections: [
    {
      heading: "About the game",
      blocks: [
        {
          type: "p",
          text: "Step into the arena where the Sun and Moon were born. POK is a 3D arcade sports game that blends competitive gameplay with fighting mechanics, inspired by the ancient Mesoamerican ball game. Compete in 1v1 and 2v2 matches where timing, positioning, and teamwork define victory. Every hit matters.",
        },
      ],
    },
    {
      heading: "Directing the studio",
      blocks: [
        {
          type: "list",
          items: [
            "Coordinating a 10-person multidisciplinary team across production, programming, game design, art, audio, and narrative, supporting sprint planning, task breakdown, and cross-disciplinary alignment.",
            "Establishing production pipelines and iteration workflows to enable rapid prototyping, clear ownership, and scalable development.",
          ],
        },
      ],
    },
    {
      heading: "In motion",
      blocks: [
        {
          type: "gallery",
          label: "POK screenshots",
          items: [
            {
              media: shot(
                "4bd6a071713ce60708467ccb8764ba44c504c1f6",
                "Two POK players at the edge of a turquoise ball court, facing a stepped temple on an island across the water.",
              ),
              caption: "The temple court.",
            },
            {
              media: shot(
                "230cb48fbb76b2b175332d6905908f91537c45e1",
                "A player dives to strike a flaming ball on a turquoise court beside a stone ring hoop.",
              ),
              caption: "Every hit is a timing and positioning call.",
            },
            {
              media: shot(
                "1b1be9c6380775effedce9dd9eabc5653c85b256",
                "Four-way split screen of a 2v2 match on the turquoise court, with the score bar in the middle.",
              ),
              caption: "2v2 split screen.",
            },
            {
              media: shot(
                "8b7271d00a5d5aa5072896f8fce420a3c0012dc2",
                "Split-screen view of two players on a sloped stone wall with a ring hoop, score bar at the bottom.",
              ),
              caption: "1v1 split screen on the wall court.",
            },
          ],
        },
      ],
    },
  ],
  seoDescription:
    "POK, a competitive arcade sports game in Unity by Jolsom Games. Jorge León Salas: game director and lead Unity developer (Photon Fusion, PlayFab, Utility AI).",
};
