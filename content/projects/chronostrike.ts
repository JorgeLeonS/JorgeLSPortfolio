import { image, loop } from "@/lib/media";
import type { Project } from "../types";

const keyArt = image(
  "/media/chronostrike/key-art.png",
  "Chronostrike key art: a fighter with a katana and a pistol in front of a neon triangle.",
);

export const chronostrike: Project = {
  slug: "chronostrike",
  title: "Chronostrike",
  year: "2024",
  period: "2024",
  studio: "Greensky Games",
  role: "Gameplay Developer",
  pitch: "An amazing time-dilation VR adventure with multiplayer.",
  summary: "An amazing time-dilation VR adventure with multiplayer.",
  platforms: ["Meta Quest"],
  stack: ["Unity", "C#", "Photon Fusion", "Vivox", "Wwise"],
  built: [
    "A centralized **Wwise** audio manager: event routing, sound-effect and voice-over priority, and a queueing system for timeline-based, multiplayer development.",
    "**Photon Fusion** features, including VFX that only appear to specific players.",
    "**Vivox** voice chat that persists through scene loads until players end their session.",
    "Voice-reactive VFX that change color with the other player’s voice volume.",
    "Editor gizmo previews of enemy attacks along the game’s timeline.",
  ],
  links: [
    {
      label: "Meta Quest Store",
      href: "https://www.meta.com/experiences/chronostrike/24697269806585974/",
      kind: "meta",
    },
  ],
  keyArt,
  logo: image("/media/chronostrike/logo.png", "Chronostrike logo"),
  hero: { kind: "youtube", id: "OBogAz29f60", title: "Chronostrike trailer", poster: keyArt },
  sections: [
    {
      heading: "Overview",
      blocks: [
        {
          type: "p",
          text: "This was the first multiplayer game I worked on professionally, so my experience in that area was initially limited. However, I still managed to learn the fundamentals and implement various features. Since I had previously worked on audio for Swarm 2, I also did a lot of audio programming for this project.",
        },
      ],
    },
    {
      heading: "Audio & Wwise integration",
      media: loop(
        "/media/chronostrike/laser-audio-tracker",
        "A red laser beam crossing a rooftop; its sound follows the point on the beam closest to the player.",
      ),
      blocks: [
        {
          type: "p",
          text: "Led audio programming by developing a centralized audio manager to route Wwise events, ensuring a streamlined audio pipeline for the game’s timeline-based development and multiplayer functionality. This system manages sound effects and voice-over priority, as well as a queueing system. I closely collaborated with our audio designer to implement his desired behaviors. One interesting task was configuring a laser’s audio source so that its position would dynamically track the closest point on the beam relative to the player. Aside from these Wwise tasks, I removed old placeholder sounds to optimize memory usage and ensure a cleaner audio pipeline.",
        },
      ],
    },
    {
      heading: "Multiplayer & Vivox integration",
      media: loop(
        "/media/chronostrike/spidey-sense",
        "A glowing bubble VFX around the player's view that changes color with the other player's voice.",
      ),
      blocks: [
        {
          type: "p",
          text: "I integrated Vivox voice chat to allow persistent communication in multiplayer mode, even during scene loading, until players ended their session. I also became more familiar with Fusion and used it to implement certain multiplayer-driven features, such as VFXs that only appeared to specific players. In one instance, the VFX changed color based on the other player's voice volume, which I found particularly cool.",
        },
      ],
    },
    {
      heading: "Other highlights",
      media: loop(
        "/media/chronostrike/other-highlights",
        "The Unity editor previewing an enemy attack's path with gizmos, synced to the game's timeline.",
      ),
      blocks: [
        {
          type: "p",
          text: "Developed editor-only functionality, including a Gizmos preview for enemy attacks based on the game's timeline. I also implemented enemy behaviors, such as an aiming turret, and collaborated with artists to integrate their work—from VFX to updating all 3D weapon models. Ensured weapon functionality, hand positions, SFX, and VFX remained consistent and bug-free.",
        },
      ],
    },
  ],
  seoDescription:
    "Chronostrike, a multiplayer time-dilation VR game for Meta Quest. Jorge León Salas: Wwise audio manager, Photon Fusion features, Vivox voice chat, voice-reactive VFX.",
};
