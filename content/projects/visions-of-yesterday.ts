import { image, loop } from "@/lib/media";
import type { Project } from "../types";

const keyArt = image(
  "/media/visions-of-yesterday/key-art.png",
  "Visions of Yesterday key art: a dim bedroom with closed blinds and bookshelves.",
);

export const visionsOfYesterday: Project = {
  slug: "visions-of-yesterday",
  title: "Visions of Yesterday",
  year: "2022",
  period: "2022 (4 months)",
  studio: "Vancouver Film School, client project for TTT Studios",
  role: "Lead Developer, Project Manager",
  pitch: "First project I led and delivered to a client.",
  summary: "First project I led and delivered to a client.",
  platforms: ["VR"],
  stack: ["Unity", "C#", "XR Interaction Toolkit", "GitHub", "Trello"],
  built: [
    "Lead programmer and project manager for a team of four, over four months.",
    "A template scene that let non-technical teammates add dialogues and actions.",
    "A coroutine-based, event-driven interactions manager that sequences characters, the player and scene actions.",
    "A post-processing manager that tweens the visual impairments.",
  ],
  links: [],
  keyArt,
  hero: {
    kind: "embed",
    src: "https://drive.google.com/file/d/1Ii90RVWKaRMNgyTDOj1oRKF_dF0z7kIf/preview",
    title: "Visions of Yesterday video",
    poster: keyArt,
  },
  sections: [
    {
      heading: "What is it?",
      media: loop(
        "/media/visions-of-yesterday/blinds-effect",
        "A dark bedroom where the view dims and blurs, imitating a dementia visual symptom.",
      ),
      blocks: [
        {
          type: "p",
          text: "A story based experience, developed in Unity, where the user will see visual impairments that try to imitate dementia symptoms. Its original use case was to create empathy in professional and at-home carers so they can better understand the daily struggles of someone with dementia.",
        },
        {
          type: "p",
          text: "It was delivered as the client project for TTT Studios on the VR/AR design and development program at Vancouver Film School.",
        },
      ],
    },
    {
      heading: "How did we do it?",
      media: loop(
        "/media/visions-of-yesterday/pills-effect",
        "A bathroom shelf with pills and the instruction “Grab your medication” breaking apart as the vision distorts.",
      ),
      blocks: [
        {
          type: "p",
          text: "In a team of four, we were tasked with ideating and developing “A VR experience that puts dementia care workers in the shoes of someone with dementia.” The team chose a story-based approach, placing the user in the role of a person with dementia receiving regular assistance with daily tasks. The limited interactions and intentionally frustrating visual impairments were designed to generate empathy.",
        },
      ],
    },
    {
      heading: "What did I do?",
      blocks: [
        {
          type: "p",
          text: "Due to the limited time (4 months) to plan, develop, adjust to the client’s feedback, and handle other projects and homework, I knew from the start that someone had to take main responsibility. I suggested being the lead programmer and project manager, and the team agreed.",
        },
        { type: "h3", text: "Project management" },
        {
          type: "p",
          text: "I set up a Trello board to manage tasks—assigning priorities and categories—and held weekly meetings to update progress. Together with a teammate, we created a timeline, defined our scope, and identified project risks.",
        },
        { type: "h3", text: "Programming" },
        {
          type: "p",
          text: "For the programming aspect, I established the GitHub repository and built a basic engine structure using the XR Interaction Toolkit. I also conducted sessions to familiarize the team with GitHub and Unity.",
        },
        {
          type: "p",
          text: "Once the basic functionality was set, I focused on creating a template scene that allowed non-technical team members to easily add dialogues or actions. In the image slideshow, Img 1 shows the Interactions Manager in Unity Editor, which sequences dialogues and actions. Img 2 displays the PlayerController, primarily used for handling dialogues. Img 3 illustrates the CharacterController, which also manages animations and movement.",
        },
        {
          type: "gallery",
          label: "Unity editor screenshots",
          items: [
            {
              media: image(
                "/media/visions-of-yesterday/interactions-manager.png",
                "Unity inspector of the Interactions Manager: a list of turns such as PlayerDialogue, Delay, SceneAction and James.",
              ),
              caption: "Img 1 - Interactions Manager in Unity Editor",
            },
            {
              media: image(
                "/media/visions-of-yesterday/player-controller.png",
                "Unity inspector of the Player Controller with the player's dialogue lines and their durations.",
              ),
              caption: "Img 2 - Player Controller in Unity Editor",
            },
            {
              media: image(
                "/media/visions-of-yesterday/character-controller.png",
                "Unity inspector of the character data for James: dialogue lines, audio clips and animation names.",
              ),
              caption: "Img 3 - Character Controller in Unity Editor",
            },
          ],
        },
        { type: "h3", text: "What I could have improved:" },
        {
          type: "list",
          items: [
            "With more time, I would have created a custom editor to manage action inputs dynamically, making it easier to track method calls.",
            "I also believe that interactions such as item grabbing, light control, or visual effects could have been managed within the engine for easier adjustments.",
          ],
        },
        { type: "h3", text: "If you want to know a little more about how everything works..." },
        {
          type: "p",
          text: "I implemented a coroutine-based, event-driven communication system between an interactions manager script, characters, the player, and scene actions. The manager iterates through an inspector-defined list and triggers the respective events for each subscribed class.",
        },
        {
          type: "list",
          items: [
            {
              text: "**Multiple characters:**",
              items: [
                "A dialogue with text and either audio or a fixed duration.",
                "Walking to a specific location.",
                "Playing an animation.",
              ],
            },
            {
              text: "**A player:**",
              items: [
                "A dialogue with text and either audio or a fixed duration.",
                "Being positioned at a specific location.",
                "Interacting with the environment.",
              ],
            },
            {
              text: "**Visual effects:**",
              items: [
                "A manager class that tweens post-processing effect values for visual enhancements.",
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
          text: "Client project for the VR and AR Design and Development course at Vancouver Film School. Team members: Anthony Fusio, Elaine Serrano, William Livingston.",
        },
      ],
    },
  ],
  seoDescription:
    "Visions of Yesterday, a Unity VR experience that simulates dementia symptoms to build empathy in carers. Jorge León Salas: lead developer and project manager.",
};
