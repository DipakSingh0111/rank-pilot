import rawData from "./data.json";

// We keep the original raw data structure but also inject flat keys 
// so that existing components can read from it without breaking.
const data: any = { ...rawData };

const sections = (rawData as any).categories?.RankPilot?.sections || {};

for (const [key, sectionData] of Object.entries(sections)) {
  const flatKey = key.charAt(0).toLowerCase() + key.slice(1);
  const variantKey = `RankPilot${key}1`;
  data[flatKey] = (sectionData as any).variants?.[variantKey];
}

export default data;
