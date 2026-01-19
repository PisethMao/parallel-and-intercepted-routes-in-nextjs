export const data = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  src: `/images/img-${String(i + 1).padStart(2, "0")}.png`,
}));