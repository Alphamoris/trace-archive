export const prints = {
  gondola: "Summit gondola",
  lake: "Lakeside camp",
  rail: "Night train",
} as const;

export type Print = keyof typeof prints;
export const stampOptions = Object.keys(prints) as Print[];
export const stampPath = (stamp: Print) => "/" + stamp + ".webp";

export function stampFor(avatar: string | null, index: number): Print {
  return stampOptions.find((stamp) => stampPath(stamp) === avatar) ?? stampOptions[index % stampOptions.length];
}

export const postmarkPeaks = "M-31 8L-20 -9L-15 -6L-4 -24L9 -5L14 -9L30 8ZM-18 8L-4 -12L-4 -5L3 8M6 8L14 0L21 8";
export const postDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

export type PublicNote = {
  id: string;
  created_at: string;
  name: string;
  role: string | null;
  message: string;
  avatar_url: string | null;
  roleId?: string;
};

export type GuestbookPage = {
  entries: PublicNote[];
  hasMore: boolean;
};
