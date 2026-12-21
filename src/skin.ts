export type SkinId = "birch" | "harbor";

export const skins = {
  birch: {
    id: "birch" as const,
    word: "LocalLoop",
    city: "Austin",
    neighborhood: "Birch",
    place: "Birch",
    lane: "14 Birch Lane, Austin",
    park: "BIRCH PARK",
    signal: "#ffe14a",
  },
  harbor: {
    id: "harbor" as const,
    word: "Northline",
    city: "Portland",
    neighborhood: "Harbor",
    place: "Harbor",
    lane: "9 Harbor Street, Portland",
    park: "HARBOR PARK",
    signal: "#8fd4ff",
  },
};

export type Look = (typeof skins)[SkinId];
