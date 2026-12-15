export const getTypes = (carte) =>
  [carte.type1, carte.type2, carte.type3, carte.type4].filter(Boolean).join(" / ");