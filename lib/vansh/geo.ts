// Small map maths for the place picker: the same projection the Nepal charts use, which district a point lies in, and which local levels /
// countries are nearest to a point (GPS or a tap on the map). No network — everything here runs on the data shipped with the app.
import { DISTRICT_PATH } from "./nepalGeo";
import { PLACES, type Place } from "./places";

const SC = 84, KX = 0.88, LON0 = 80, LAT1 = 30.5;
export const projX = (lon: number) => (lon - LON0) * KX * SC;
export const projY = (lat: number) => (LAT1 - lat) * SC;
export const unprojX = (x: number) => x / (KX * SC) + LON0;
export const unprojY = (y: number) => LAT1 - y / SC;
export const NEPAL_W = Math.round(projX(88.3));
export const NEPAL_H = Math.round(projY(26.3));

let POLYS: { name: string; rings: [number, number][][] }[] | null = null;
function polys() {
  if (POLYS) return POLYS;
  POLYS = Object.entries(DISTRICT_PATH).map(([name, d]) => ({
    name,
    rings: d.split("M").filter(Boolean).map((r) => r.replace("Z", "").split("L").map((pt) => pt.trim().split(" ").map(Number) as [number, number])),
  }));
  return POLYS;
}
const inRing = (x: number, y: number, r: [number, number][]) => {
  let c = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
/** the district (by its name in places.ts) that contains this point, or null outside Nepal */
export function districtAt(lat: number, lon: number): string | null {
  const x = projX(lon), y = projY(lat);
  for (const p of polys()) if (p.rings.some((r) => inRing(x, y, r))) return p.name;
  return null;
}
const dist2 = (la1: number, lo1: number, la2: number, lo2: number) => {
  const k = Math.cos((((la1 + la2) / 2) * Math.PI) / 180);
  return (la1 - la2) ** 2 + ((lo1 - lo2) * k) ** 2;
};
/** nearest local levels (towns) to a point, nearest first; limited to a district when one is given */
export function nearestLocals(lat: number, lon: number, n = 3, district?: string | null): Place[] {
  return PLACES.filter((p) => p.level === "city" && p.pt && (!district || p.parent === district))
    .map((p) => [p, dist2(lat, lon, p.pt!.lat, p.pt!.lon)] as const)
    .sort((a, b) => a[1] - b[1]).slice(0, n).map(([p]) => p);
}
/** nearest country centre — only a hint for a GPS point outside Nepal */
export function nearestCountry(lat: number, lon: number): Place | null {
  const c = PLACES.filter((p) => p.level === "country").map((p) => [p, dist2(lat, lon, p.lat, p.lon)] as const).sort((a, b) => a[1] - b[1])[0];
  return c ? c[0] : null;
}
