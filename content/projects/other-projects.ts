import { image, loop } from "@/lib/media";
import type { Project } from "../types";

const keyArt = image(
  "/media/other-projects/key-art.png",
  "Collage of three earlier games: Escape Velocity, Bow Platformer and Geometry Guars.",
);
const gh = (href: string) => [{ label: "GitHub", href, kind: "github" as const }];

export const otherProjects: Project = {
  slug: "other-projects",
  title: "Other Projects",
  year: "Earlier",
  period: "Before 2022",
  studio: "Tecnológico de Monterrey and personal projects",
  role: "Mostly student projects",
  pitch:
    "Smaller but cool projects that I think still deserve to be here. Mostly student projects.",
  summary:
    "Smaller but cool projects that I think still deserve to be here. Mostly student projects.",
  platforms: ["PC", "Oculus Rift"],
  stack: ["Unity", "C#", "UNet", "Cinemachine"],
  built: [
    "**Geometry Guars**: an arena shooter with three enemy types and a difficulty curve.",
    "**Star Wolf**: a Starfox-inspired space game with single and multiplayer modes over UNet.",
    "**Bow Platformer**: a two-player, one-keyboard platformer with wall jumps and collectable arrows.",
    "**Pon tu semilla**: a one-week Oculus Rift experience about climate change.",
    "**Cadena Perpetua** and **Escape Velocity**: a beat ’em up and an endless runner.",
  ],
  links: [{ label: "GitHub", href: "https://github.com/JorgeLeonS", kind: "github" }],
  keyArt,
  hero: keyArt,
  sections: [
    {
      heading: "Geometry Guars",
      links: gh("https://github.com/JorgeLeonS/Unity-Games/tree/master/GeometryGuars"),
      blocks: [
        {
          type: "p",
          text: "This game mimics the basic gameplay of Geometry Wars, published by Activision. The main objective is to shoot the spawning enemies to obtain the biggest score.",
        },
        {
          type: "row",
          media: loop(
            "/media/other-projects/geometry-guars",
            "Geometry Guars: a glowing ship shooting neon enemies on a green grid.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "Three types of enemies (slow, regular, fast) randomly spawned with Gizmos at a safe distance from the player.",
                "A particle system that shows when either a bullet or the player collides with an enemy.",
                "Difficulty (enemy spawning speed) increases exponentially according to an animation curve.",
                "The glow in enemies, player, bullets, and the pattern was applied through default Unity shaders.",
                "The player movement is controlled by acceleration and turning speed.",
                "Bullets are spawned in a different rotation depending on the clicked arrow.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Star Wolf",
      links: gh("https://github.com/JorgeLeonS/StarWolf_Game"),
      blocks: [
        {
          type: "p",
          text: "A space-based game where the player constantly moves forward while avoiding and/or shooting different objects such as immobile mines, space debris, and following enemies. The movement mechanics are inspired by Starfox.",
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/star-wolf-1.png",
            "Star Wolf: the player's ship heading toward enemy ships over a galaxy backdrop.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "Single and Multiplayer mode through UNet Networking (object instancing is reduced in Multiplayer for better performance).",
              ],
            },
          ],
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/star-wolf-2.png",
            "Star Wolf in the Unity editor: space debris of different sizes around the Cinemachine dolly track.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "A Cinemachine Dolly Cart is used to keep a constant forward movement, limiting X and Y with the camera view.",
                "Instancing for different objects with random size, varying damage, and five levels of detail based on distance.",
              ],
            },
          ],
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/star-wolf-3.png",
            "Star Wolf in the Unity editor: the green mesh the following enemy uses to find the player.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "The following enemy uses a Finite State Machine and a mesh-based approach to find the player's position and guide itself.",
              ],
            },
          ],
        },
        {
          type: "note",
          text: "Final project for the Modeling and Animation class at ITESM. Developed by: Alfredo Prado Cajiga, Alonso Narro Delgado, and Jorge León Salas, with guidance from Professor Sergio Ruiz Loza.",
        },
      ],
    },
    {
      heading: "Bow Platformer",
      links: gh("https://github.com/JorgeLeonS/Unity-Games/tree/master/BowPlatformer"),
      blocks: [
        {
          type: "p",
          text: "A local multiplayer platformer whose objective is to shoot an arrow and defeat the other player.",
        },
        {
          type: "row",
          media: loop(
            "/media/other-projects/bow-platformer",
            "Bow Platformer: two players in a pixel-art jungle level with spinning platforms.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                {
                  text: "Both players share the same keyboard:",
                  items: [
                    "Player 1 uses WASD + Space to jump + F to shoot.",
                    "Player 2 uses arrow keys + Right CTRL to jump + Right Shift to shoot.",
                  ],
                },
                "The platform is infinite; going out of bounds warps you to the opposite side.",
                "Players have a double jump and can also wall jump for added mobility.",
                "Arrows stick to the map, can be collected, up to 5 carried.",
                "Various platform behaviors: moving, rotating, climbable, non-walkable, floating, pushable, treadmill-like.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Pon tu semilla",
      links: gh("https://github.com/JorgeLeonS/PonTuSemilla"),
      blocks: [
        {
          type: "p",
          text: "Literally translated to “Plant your seed,” this VR experience aims to raise awareness about climate change. Developed in one week for the Oculus Rift at Tecnológico de Monterrey, Querétaro Campus.",
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/pon-tu-semilla-1.png",
            "Pon tu semilla: a stylized forest with purple trees and glowing markers on the grass.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "Full Oculus functionality: movement, collision, following cameras, distance grabbers, etc.",
                "Reactive objects that can be grabbed when pointed at.",
              ],
            },
          ],
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/pon-tu-semilla-2.png",
            "Pon tu semilla: the forest fire scene, lit in orange and red.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                {
                  text: "Four main scenes for climate change awareness:",
                  ordered: true,
                  items: [
                    "Introduction video explaining the problem.",
                    "Calling 911 to extinguish a forest fire, simulated with smoke, fire particles, and red lighting.",
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "row",
          media: image(
            "/media/other-projects/pon-tu-semilla-3.png",
            "Pon tu semilla: organic and inorganic garbage cans for sorting trash.",
          ),
          blocks: [
            {
              type: "list",
              ordered: true,
              start: 3,
              items: [
                "Organic and inorganic garbage separation using two garbage cans.",
                "Planting seeds for reforestation: glowing seeds can be thrown on the ground, spawning a tree where they land.",
              ],
            },
          ],
        },
        {
          type: "note",
          text: "Professors: Luis Raúl Castillo Coronel and Eduardo Rosado Colmenares. Unity & programming: Jorge León Salas and Fernando Carrillo. 3D models: Alberto Pérez and Pedro Aguirre.",
        },
      ],
    },
    {
      heading: "Cadena Perpetua",
      links: gh("https://github.com/JorgeLeonS/CadenaPerpetua-Game"),
      blocks: [
        {
          type: "p",
          text: "A Beat Em' Up game developed by 5th semester students at the Tecnológico de Monterrey, Mexico City Campus. The player must cross 3 levels while avoiding or defeating cops to escape from prison.",
        },
        {
          type: "row",
          media: loop(
            "/media/other-projects/cadena-perpetua",
            "Cadena Perpetua: the player fighting prison guards in a side-scrolling level.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                {
                  text: "Four enemy types:",
                  items: [
                    "Melee attacker that patrols, then attacks in close range.",
                    "Gun shooter that patrols, then shoots from afar.",
                    "Guard dogs that run forward in the last level.",
                    "A boss that spawns dogs; must be defeated to win the game.",
                  ],
                },
                {
                  text: "Five item/weapon types:",
                  items: [
                    "MedKit (regenerate health)",
                    "Shield (blocks attacks)",
                    "Knife (short-range, high damage)",
                    "Beating stick (longer range, similar damage)",
                    "Pistol (long-range, highest damage)",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Escape Velocity",
      links: gh("https://github.com/JorgeLeonS/Unity-Games/tree/master/EscapeVelocity"),
      blocks: [
        {
          type: "p",
          text: "An endless runner set in space. In this 2D game, random asteroids appear from the top of the screen. The player has three lives to avoid collisions; the goal is to travel the longest distance possible.",
        },
        {
          type: "row",
          media: loop(
            "/media/other-projects/escape-velocity",
            "A small ship dodging falling asteroids in Escape Velocity.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "Getting hit with more than one life left triggers a green explosion and a sound effect.",
                "Losing the last life triggers an orange explosion, shows total distance, and a retry menu.",
                "Player movement and asteroid spawning area are restricted.",
                "Ship velocity increases according to distance traveled.",
              ],
            },
          ],
        },
      ],
    },
  ],
  seoDescription:
    "Earlier and student projects by Jorge León Salas: Unity arena shooters, a Starfox-style space game, a local multiplayer platformer and a VR climate experience.",
};
