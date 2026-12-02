import { image, loop } from "@/lib/media";
import type { Project } from "../types";

const keyArt = image(
  "/media/cyber-attack/key-art.png",
  "Cyber Attack key art: the game's logo over a planet and drifting space debris.",
);

export const cyberAttack: Project = {
  slug: "cyber-attack",
  title: "Cyber Attack",
  year: "2022",
  period: "2022",
  studio: "Vancouver Film School, final project",
  role: "Student Project",
  pitch: "Desktop VR Board Game based in space, done in UE5. My first released project.",
  summary: "Desktop VR Board Game based in space, done in UE5. My first released project.",
  platforms: ["Steam (PC VR)"],
  stack: ["Unreal Engine 5", "Blueprints", "Niagara", "Multiplayer (up to 4 players)"],
  built: [
    "The MAZE: a first-person shooter mode that takes over when a player is teleported out of the board game.",
    "Self-destructing robots that patrol, chase the player with AI movement and need three hits to destroy.",
    "Spatialized sound for every robot action, synced to animation events.",
    "VR gun mechanics adapted from Epic’s Lyra project.",
    "Two VR terminal puzzles: memory and laser alignment.",
  ],
  links: [
    {
      label: "Steam",
      href: "https://store.steampowered.com/app/2122960/Cyber_Attack_VR_board_game/",
      kind: "steam",
    },
  ],
  keyArt,
  logo: image("/media/cyber-attack/logo.png", "Cyber Attack logo"),
  hero: { kind: "youtube", id: "YMunG3BXT5s", title: "Cyber Attack trailer", poster: keyArt },
  sections: [
    {
      heading: "What is it?",
      blocks: [
        {
          type: "p",
          text: "Having a futuristic-space theme, the ship AI has gone crazy and ejected the astronauts out of the ship D: The players first start on a turn based board game, where they control the remaining good robots and have to cooperate to collect enough data so they can recover control of the ship. It's a fast paced, strategy game where most of the actions to perform are randomized, from the movement, attack, energy points, to a special option that can spawn more enemies, give more time for turns, or maybe teleport the player to the other section of the game, the MAZE.",
        },
      ],
    },
    {
      heading: "How did we do it?",
      blocks: [
        {
          type: "p",
          text: "The team started with 4 people (me included), who did all the development; later, some people from the same school joined and helped with design, story, and SFX.",
        },
        {
          type: "p",
          text: "It's an Unreal Engine 5 (Blueprint only) VR network game for up to four players.",
        },
      ],
    },
    {
      heading: "What did I do?",
      blocks: [
        {
          type: "p",
          text: "When a player gets teleported to the MAZE, it changes the whole game mechanic from a board game to a first-person shooter. In that mode, you will find two different challenges: fast, self-destructing, chasing robots and terminals that contain two different puzzles. The objective is to find two specific terminals that will allow the player to go back to the board game. However, while the player is trapped, shooting at robots while figuring out where the terminals are on the labyrinth is the most fun part for me.",
        },
      ],
    },
    {
      heading: "Robots",
      blocks: [
        {
          type: "row",
          media: loop(
            "/media/cyber-attack/robots-action",
            "A self-destructing robot leaping at the player in the neon MAZE.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "Randomly patrol on the MAZE until a player enters their field of view or shoots at them.",
                "Chase the player around the map using AI movement.",
                "When a player is close, the self-destruct counter starts, making them jump, play an alerting sound, and trigger a glowing effect—pretty scary if you don’t notice them.",
                "They need to be shot 3 times in order to destroy them without damaging the player. (If the player gets damaged 5 times, it’s game over for everyone.)",
              ],
            },
          ],
        },
        {
          type: "row",
          media: loop(
            "/media/cyber-attack/robots-gun",
            "The player shooting robots with a VR gun.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                {
                  text: "Spatialized sound implementation for all the robot actions:",
                  items: [
                    "Matching footstep sound with walking and running through animation events.",
                    "Sounds for when they are about to explode, exploding, and getting damaged.",
                  ],
                },
                {
                  text: "Implemented all the gun mechanics for destroying the robots:",
                  items: [
                    "I used a gun from the Lyra project template (by Epic Games) and adapted it to VR. The model, Niagara VFX, and SFX were taken from that project.",
                    "Used a shooting mechanism that damages the robots.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Puzzles",
      blocks: [
        {
          type: "p",
          text: "When a player finds and enters a Terminal, two different puzzles can be spawned:",
        },
        {
          type: "row",
          media: loop(
            "/media/cyber-attack/memory-puzzle",
            "The memory puzzle: grabbing shapes to find matching pairs.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "A memory puzzle. The player can grab and move shapes to check their positions. Once a shape is selected, the rest will change to the same shape. The goal is to find the matching pieces and select them one after the other. When all pairs are found, the puzzle is completed.",
              ],
            },
          ],
        },
        {
          type: "row",
          media: loop(
            "/media/cyber-attack/alignment-puzzle",
            "The alignment puzzle: moving a glowing sphere to line up lasers with contact points.",
          ),
          blocks: [
            {
              type: "list",
              items: [
                "An alignment puzzle. The player needs to grab the moving sphere and align the connection lasers to the scattered contact points. The goal is to align all the cables simultaneously. Although it sounds simple, the Niagara effects implementation and very bright post-processing lights make it quite challenging.",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Credits",
      blocks: [
        {
          type: "note",
          text: "Final project for the VR and AR Design and Development course at Vancouver Film School. Team members: Dmitrii Orlov, Hugo Carrillo, Morlán Beltrán.",
        },
      ],
    },
  ],
  seoDescription:
    "Cyber Attack, a space-themed VR multiplayer board game made in Unreal Engine 5 at Vancouver Film School. Jorge León Salas built the MAZE shooter mode and puzzles.",
};
