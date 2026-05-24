import arganPremium from "../data/mockCases/argan-premium.json";
import arganAuthentic from "../data/mockCases/argan-authentic.json";
import safranTaliouine from "../data/mockCases/safran-taliouine.json";
import mielThym from "../data/mockCases/miel-thym.json";
import tapisTazenakht from "../data/mockCases/tapis-tazenakht.json";
import bijouxTiznit from "../data/mockCases/bijoux-tiznit.json";
import surfTaghazout from "../data/mockCases/surf-taghazout.json";
import agrumesSouss from "../data/mockCases/agrumes-souss.json";
import poterieInzegane from "../data/mockCases/poterie-inzegane.json";
import cactusHuile from "../data/mockCases/cactus-huile.json";
import amlouTerroir from "../data/mockCases/amlou-terroir.json";
import baboucheTafraout from "../data/mockCases/babouche-tafraout.json";
import eauSouss from "../data/mockCases/eau-souss.json";
import tissageTaroudant from "../data/mockCases/tissage-taroudant.json";
import oliveAitbaha from "../data/mockCases/olive-aitbaha.json";

export const mockCases = [
  arganPremium,
  arganAuthentic,
  safranTaliouine,
  mielThym,
  tapisTazenakht,
  bijouxTiznit,
  surfTaghazout,
  agrumesSouss,
  poterieInzegane,
  cactusHuile,
  amlouTerroir,
  baboucheTafraout,
  eauSouss,
  tissageTaroudant,
  oliveAitbaha
];

export function findMatchingMockCase(
  sector: string,
  keywords: string[],
  positioning: string | null
) {
  // Simple heuristic matching to find the closest mock case
  const scores = mockCases.map((c) => {
    let score = 0;
    
    // Sector match
    if (sector && c.sector.toLowerCase() === sector.toLowerCase()) {
      score += 5;
    }
    
    // Positioning match
    if (positioning && c.positioning.toLowerCase() === positioning.toLowerCase()) {
      score += 3;
    }
    
    // Keywords overlap
    if (keywords && keywords.length > 0) {
      const matchCount = c.keywords.filter((k) =>
        keywords.some((userKey) => userKey.toLowerCase().includes(k.toLowerCase()))
      ).length;
      score += matchCount * 2;
    }
    
    return { caseData: c, score };
  });

  // Sort by score descending and return the best match (fallback to first if none score above 0)
  scores.sort((a, b) => b.score - a.score);
  return scores[0]?.score > 0 ? scores[0].caseData : mockCases[0];
}
