import type { Inline } from "./types";

export const site = {
  url: "https://jols.dev",
  name: "Jorge León Salas",
  shortName: "Jorge LS",
  jobTitle: "Unity Developer & Game Director",
  /** From the CV profile, in Jorge's words. */
  tagline: "Gamer at heart, game developer by passion.",
  intro:
    "Game director and lead Unity developer. I build gameplay, multiplayer and XR, and right now I’m leading a 10-person team on POK at Jolsom Games.",
  availability: "Open to remote roles · Mexico City (UTC-6)",
  description:
    "Jorge León Salas, Unity developer and game director in Mexico City. Gameplay, multiplayer and XR: POK (Jolsom Games), Shadow Chambers, Chronostrike and Swarm 2.",
  email: "jorge.leons@outlook.com",
  locality: "Mexico City",
  country: "MX",
  cv: "/cv/Jorge-Leon-Salas-CV.pdf",
  studio: { name: "Jolsom Games", url: "https://store.steampowered.com/app/4513280/POK" },
  social: {
    linkedin: "https://www.linkedin.com/in/jorge-leon-salas/",
    github: "https://github.com/JorgeLeonS",
    discord: "https://discordapp.com/users/jorgels3312",
  },
  fontCredit: {
    text: "Terminal Grotesque by Raphaël Bastide (Velvetyne Type Foundry)",
    href: "https://velvetyne.fr/fonts/terminal-grotesque/",
  },
} as const;

/** Skill groups for the Me page. Drafted from the CV and project copy; Jorge to review. */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Gameplay",
    items: [
      "Unity (C#), gameplay systems and game flow",
      "Ball physics and tunable shot systems",
      "Enemy AI: state machines, Utility AI, procedural spawning",
      "Inverse kinematics",
      "Unreal Engine 5 (Blueprints)",
    ],
  },
  {
    group: "Multiplayer",
    items: [
      "Photon Fusion",
      "PlayFab: leaderboards, cross-progression",
      "Vivox voice chat",
      "Multiplayer-aware VFX and audio",
    ],
  },
  {
    group: "XR",
    items: [
      "Meta Quest and Pico SDKs",
      "Stable 90 fps on Quest 2 and Pico 4",
      "Meta Quest Store performance requirements",
      "Hurricane VR, XR Interaction Toolkit",
    ],
  },
  {
    group: "Tools & AI",
    items: [
      "Custom Unity editor tools and in-game debug menus",
      "Wwise audio integration",
      "Generative AI pipelines: OpenAI, Anthropic, ElevenLabs, Flux",
      "Prompt engineering",
    ],
  },
];

type AboutSection = { heading: string; body: Inline[] };

/** The About copy, verbatim from the previous site. */
export const about = {
  title: "About me",
  bio: {
    heading: "Who I am",
    body: [
      "Hello! I’m **Jorge**, a game developer and software engineer with a background in **Computer Science**. My passion for immersive experiences started early on and led me to explore game design and VR/AR development. After attending an intensive one-month Game Design and Programming program at Vancouver Film School in 2019, I knew I had found my calling—so much so that I enrolled in a VR and AR Design and Development program in 2022, and I’ve never looked back!",
    ],
  } satisfies AboutSection,
  experience: {
    heading: "Experience & what I do",
    body: [
      "I’ve had the chance to work on numerous projects involving both **Unity (C#)** and **Unreal Engine (Blueprints)**, with a bit of web development sprinkled in for good measure. I’m a firm believer in combining creativity with technical know-how to deliver engaging, polished results—whether it’s a game prototype, a VR/AR experience, or a sleek web application.",
    ],
  } satisfies AboutSection,
  approach: {
    heading: "My approach & teamwork",
    items: [
      {
        title: "I know how to code",
        text: "Primarily in Unity (C#), but I’m also comfortable with Unreal Blueprints and eager to dive deeper into C++. Web technologies? Been there, done that!",
      },
      {
        title: "I appreciate great design",
        text: "Collaborating with designers and artists taught me how much work goes into creating visually compelling environments and interfaces—and I love every bit of it.",
      },
      {
        title: "I thrive in teams",
        text: "For me, truly great work emerges when everyone understands and supports each other, and I find real joy in bringing people together. I’ve also guided and managed teams on multiple occasions, helping us push projects across the finish line.",
      },
      {
        title: "I’m always improving",
        text: "Whether it’s hunting for a more efficient solution or refactoring existing code, I constantly push myself to do better (sometimes at the cost of redoing something that already works...)",
      },
    ],
  },
  ai: {
    heading: "AI: my superpower",
    body: [
      "Lately, I’ve also been harnessing **AI** tools to speed up development and spark fresh ideas. It often feels like a superpower that can supercharge productivity, but as Uncle Ben famously said, “with great power comes great responsibility.” I keep ethics, fairness, and user well-being in mind whenever I integrate AI into my projects, ensuring that technology enhances experiences in meaningful ways.",
      "Check out [Shadow Chambers](/projects/shadow-chambers) if you want to know more about how I’ve used AI in my projects.",
    ],
  } satisfies AboutSection,
  personal: {
    heading: "A bit about me",
    body: [
      "When I’m not coding or working on a new game concept, you’ll probably find me **playing videogames**—I’m a huge Nintendo fan—or binge-watching my favorite series, anime, and movies. I also love exploring the outdoors, going on hikes, and immersing myself in nature. Even though I cherish my Mexican roots, my time in Canada opened my eyes to new cultures and adventures, fueling my desire to get to know what the world has to offer, so I'm open for relocation!",
    ],
  } satisfies AboutSection,
  funFacts: {
    heading: "Fun facts",
    items: [
      "I’m a big technology and gadgets enthusiast.",
      "My favorite food is Mexican, but I also love Asian gastronomy, can't decide between Chinese and Japanese for my top 2.",
      "I enjoy a wide range of music—especially alternative rock, electronic, 80s, and indie.",
    ],
  },
  connect: {
    heading: "Let’s connect",
    body: [
      "Whether you want to team up for an exciting project, talk about the future of gaming, or share your favorite taco spot, I’m always happy to connect. Feel free to reach out and let’s see what we can create together!",
    ],
  } satisfies AboutSection,
};
