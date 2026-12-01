// Words and facts used in more than one place on the page.
export const TESSA = 'https://tessa-holt-web.kindriver-8057926c.australiaeast.azurecontainerapps.io';
export const EMAIL = 'philip.beadle@agenticgrid.ai';
export const LINKEDIN = 'https://www.linkedin.com/in/philipbeadle';
export const RACE =
  'https://www.racefor2030.com.au/project/agenticgrid-ai-breaking-the-barriers-with-ai-assisted-energy-modelling/';

// Captions and credits travel with each picture. They are the ones cleared for Tessa's public pages:
// keep the credits word for word (web/public/media.json in her repo).
export const clips = {
  hero: {
    place: 'Salisbury, Adelaide',
    caption: 'Ten feeders from Salisbury zone substation, each in its own colour, drawn from published data.',
    alt: 'A suburb at night from the air, its powerlines drawn as glowing coloured lines along every street.',
    credit:
      "Powerlines from the South Australian Government's public map; addresses from the national address file; aerial photographs Location SA; roads and buildings © OpenStreetMap contributors and Overture Maps.",
  },
  simulator: {
    place: 'Salisbury, Adelaide',
    caption: 'Each glow is a made-up household from the 2021 Census, home when its routine says.',
    alt: "Houses along a suburban street, some glowing, with the network's lines drawn in light along the road.",
    credit:
      "Households made up from the 2021 Census; traffic fitted to the SA Department for Infrastructure and Transport's counts (CC BY 4.0) and simulated with Eclipse SUMO; substation load from Tessa's study of SA Power Networks' published data; roads © OpenStreetMap contributors.",
  },
  microgrid: {
    place: 'Far west New South Wales',
    caption: "Tibooburra's feeder, running close to 300 km north from Mount Gipps, near Broken Hill.",
    alt: 'A single powerline drawn in yellow light across an empty red plain at sunset.',
    credit: 'RACE for 2030 project 1116; Monash University; Essential Energy; AgenticGrid; modelled by Tessa.',
  },
  lightson: {
    place: 'Broken Hill',
    caption: "On foot in the model of the town.",
    alt: 'A street in an outback town at eye level, with houses, power poles and wires under a blue sky.',
    credit:
      'Aerial photographs NSW Spatial Services (CC BY 4.0); elevation Geoscience Australia (CC BY 4.0); roads and buildings Overture Maps and © OpenStreetMap contributors.',
  },
} as const;
export type ClipId = keyof typeof clips;
