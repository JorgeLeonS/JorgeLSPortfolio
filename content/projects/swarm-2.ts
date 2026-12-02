import { image, loop } from "@/lib/media";
import type { Project } from "../types";

const keyArt = image(
  "/media/swarm-2/key-art.png",
  "Swarm 2 key art: an armed soldier leaping between skyscrapers past a purple alien.",
);

export const swarm2: Project = {
  slug: "swarm-2",
  title: "Swarm 2",
  year: "2023",
  period: "2023",
  studio: "Greensky Games",
  role: "Gameplay Developer",
  pitch:
    "Personally, one of my favourite VR games and the first game I worked on inside a professional studio.",
  summary:
    "Personally, one of my favourite VR games and the first game I worked on inside a professional studio.",
  platforms: ["Meta Quest", "Pico", "Steam"],
  stack: ["Unity", "C#", "Wwise", "Meta Quest SDK", "Pico SDK"],
  built: [
    "A stable **90 fps** on Quest 2 and Pico 4, working across both headsets’ SDKs.",
    "Procedural enemy spawning and enemy AI built on state machines.",
    "Boss shoulder turrets with independent states, **inverse kinematics** and lasers that predict the player’s position.",
    "Designer tools, like a customizable laser system with variable movement and gameplay settings.",
    "A centralized Wwise audio manager and voice-over systems.",
  ],
  links: [
    { label: "Steam", href: "https://store.steampowered.com/app/2929260/SWARM_2/", kind: "steam" },
    {
      label: "Meta Quest Store",
      href: "https://www.meta.com/experiences/swarm-2/5791805387504648/",
      kind: "meta",
    },
    {
      label: "Pico Store",
      href: "https://store-global.picoxr.com/en/detail/1/7283529719864344581",
      kind: "pico",
    },
  ],
  keyArt,
  logo: image("/media/swarm-2/logo.png", "Swarm 2 logo"),
  hero: { kind: "youtube", id: "-152LOXaM-g", title: "Swarm 2 trailer", poster: keyArt },
  sections: [
    {
      heading: "Overview",
      blocks: [
        {
          type: "p",
          text: "During my time on this project, I worked very closely with the game director, game designers, artists, and other developers to accomplish a broad range of tasks, including feature development, tool creation, technical art implementation, and overall polish and performance work.",
        },
      ],
    },
    {
      heading: "Audio programming",
      blocks: [
        {
          type: "p",
          text: "I collaborated with various audio designers, ranging from small studios to independent artists, to create a centralized audio manager and integrate new Wwise-based sounds. These ranged from single event calls to more robust systems controlling different character voice-overs in multiple scenarios. Additionally, I had to accommodate the different headset functionalities of the Meta Quest and Pico devices, ensuring the game could pause and resume music and voice-overs accordingly. In one urgent case, I rapidly learned how to set up sounds in Wwise and route them to Unity, which introduced me to Wwise profiling and further refined my audio implementation skills.",
        },
      ],
    },
    {
      heading: "Pico headset functionality",
      media: image(
        "/media/swarm-2/quest-3-and-pico.jpg",
        "A Meta Quest 3 and a Pico 4 headset with their controllers.",
      ),
      blocks: [
        {
          type: "p",
          text: "Although I didn't implement the initial support for multiple VR headsets, I became well-versed in the Meta Quest and Pico SDKs, their update changelogs, and the relevant APIs. This knowledge ensured our desired game features were correctly implemented and helped me address graphics and frame rate issues stemming from supporting both headsets.",
        },
      ],
    },
    {
      heading: "Other highlights",
      blocks: [
        {
          type: "gallery",
          label: "Swarm 2 highlights",
          items: [
            {
              media: loop(
                "/media/swarm-2/aiming-turrets",
                "An enemy turret tracking the player from a tower.",
              ),
              caption:
                "Employed mathematical concepts to implement various enemy behaviors, such as turrets that track the player's position while rotating along two different axes (base and barrel).",
            },
            {
              media: loop(
                "/media/swarm-2/teleporting-zoid",
                "A teleporting enemy blinking to a new position after being shot.",
              ),
              caption:
                "Developed a teleporting enemy that, upon being hit, relocates to a newly calculated position at a safe distance from the player and within level boundaries.",
            },
            {
              media: loop(
                "/media/swarm-2/laser-corridor",
                "A corridor full of lasers, shown in the Unity editor.",
              ),
              caption:
                "Created a customizable laser system with variable movement and gameplay settings, this feature was used in the final level of the rogue-like mode... Only as static lasers in different positions, but hey, the functionality was there.",
            },
          ],
        },
        {
          type: "p",
          text: "Implemented the featured bosses' shoulder turrets, each with custom states acting independently from the main boss. Two bosses required inverse kinematics, while the last one featured lasers with player position prediction.",
        },
      ],
    },
  ],
  seoDescription:
    "Swarm 2, a VR action game for Meta Quest, Pico and Steam. Jorge León Salas: 90 fps on Quest 2 and Pico 4, enemy AI, inverse kinematics, designer tools, Wwise audio.",
};
