// Replace each pair with verified work, then switch placeholder to false.
export type RoleNotes = { points: [string, string]; placeholder?: boolean };

export const experienceDrafts: Partial<Record<string, RoleNotes>> = {
  "Rackspace Technology": {
    placeholder: true,
    points: [
      "Traced a support assistant’s outdated answers to older runbooks outranking current guidance.",
      "Added version checks at retrieval time and replayed past questions to catch regressions.",
    ],
  },
  Anakin: {
    placeholder: true,
    points: [
      "Found that changes in pack size were triggering false price alerts across supplier feeds.",
      "Compared prices per unit and routed uncertain product matches to a reviewer.",
    ],
  },
  Twigg: {
    placeholder: true,
    points: [
      "Tracked duplicate ledger entries to payment notifications arriving again after a timeout.",
      "Added a unique transaction key so the ledger could safely ignore concurrent retries.",
    ],
  },
  "BRIHAT INFO TECH": {
    placeholder: true,
    points: [
      "Found why some paying customers lost access when they closed the checkout tab too early.",
      "Activated plans on the server and checked for missed confirmations against payment records.",
    ],
  },
  SOLIEUM: {
    placeholder: true,
    points: [
      "Discovered that two teams were comparing model runs against different versions of the same dataset.",
      "Designed a run history that pins the data, code and settings behind each result.",
    ],
  },
  "REMOTE MUNSHI": {
    placeholder: true,
    points: [
      "Reproduced a booking conflict that only appeared when two clients chose the same slot at once.",
      "Enforced a single reservation per slot in the database and offered the next opening immediately.",
    ],
  },
};
