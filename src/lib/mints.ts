
export interface MintRecommendation {
  name: string;
  description: string;
  url: string;

  comparison?: string;
}

export const RECOMMENDED_MINTS: MintRecommendation[] = [
  {
    name: "macadamia",
    description: "Cashu mint accepted by dvmkit's first-party DVMs",
    url: "https://mint.macadamia.cash",
  },
];
