// Words and facts used in more than one place on the page.
export const TESSA = 'https://tessa-holt-web.kindriver-8057926c.australiaeast.azurecontainerapps.io';
export const EMAIL = 'philip.beadle@agenticgrid.ai';
export const LINKEDIN = 'https://www.linkedin.com/in/philipbeadle';
export const RACE =
  'https://www.racefor2030.com.au/project/agenticgrid-ai-breaking-the-barriers-with-ai-assisted-energy-modelling/';

export const MICROGRIDS =
  'https://www.racefor2030.com.au/project/agenticgrid-ai-essential-energy-case-study/';
export const ASK =
  'https://www.racefor2030.com.au/content/uploads/FINAL-0772-Ask-the-energy-Final-report.pdf';

// The caption and credit travel with the picture. They are the ones cleared for Tessa's public pages:
// keep the credits word for word (web/public/media.json in her repo).
export const clips = {
  hero: {
    place: 'Salisbury, Adelaide',
    caption: 'Ten feeders from Salisbury zone substation, each in its own colour, drawn from published data.',
    alt: 'A suburb at night from the air, its powerlines drawn as glowing coloured lines along every street.',
    credit:
      "Powerlines from the South Australian Government's public map; addresses from the national address file; aerial photographs Location SA; roads and buildings © OpenStreetMap contributors and Overture Maps.",
  },
} as const;
export type ClipId = keyof typeof clips;

export const MS_LEARN = 'https://learn.microsoft.com/en-au/users/philipbeadle-1117/credentials/exams?tab=credentials-tab';
