export type SkinId = "birch" | "harbor";

export const skins = {
  birch: {
    id: "birch" as const,
    word: "LocalLoop",
    place: "Birch",
    lane: "14 Birch Lane",
    park: "BIRCH PARK",
    signal: "#d84a32",
  },
  harbor: {
    id: "harbor" as const,
    word: "Northline",
    place: "Harbor",
    lane: "9 Harbor Street",
    park: "HARBOR PARK",
    signal: "#1d6a7a",
  },
};

export type Look = (typeof skins)[SkinId];
