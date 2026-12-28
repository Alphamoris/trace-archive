// Replace each pair with verified work, then switch placeholder to false.
export type RoleNotes = { points: [string, string]; placeholder?: boolean };

export const experienceDrafts: Partial<Record<string, RoleNotes>> = {
  "Rackspace Technology": {
    placeholder: true,
    points: [
      "Built a replay tool to trace the sources and actions behind an AI assistant’s answers.",
      "Added checks to separate missing documents from mistakes in the model’s reasoning.",
    ],
  },
  Anakin: {
    placeholder: true,
    points: [
      "Standardized product names and units across supplier feeds.",
      "Built a review queue for listings that couldn’t be matched automatically.",
    ],
  },
  Twigg: {
    placeholder: true,
    points: [
      "Built a shared activity feed that resumed after a lost connection.",
      "Assigned each update a unique ID so retries couldn’t create duplicates.",
    ],
  },
  "BRIHAT INFO TECH": {
    placeholder: true,
    points: [
      "Built the checkout flow from plan selection to payment confirmation.",
      "Made receipts recoverable even when a customer closed the tab mid-payment.",
    ],
  },
  SOLIEUM: {
    placeholder: true,
    points: [
      "Designed a workspace for comparing research experiments.",
      "Linked each result to its data, settings and code so teammates could repeat a run.",
    ],
  },
  "REMOTE MUNSHI": {
    placeholder: true,
    points: [
      "Built a booking calendar that showed appointments in each visitor’s local time.",
      "Added a final availability check to prevent double bookings.",
    ],
  },
};
