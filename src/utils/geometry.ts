/**
 * Points for the LUCES eight-point radiant star.
 * Cardinal rays reach `r`; diagonal rays reach `r * minorRatio`.
 */
export function radiantStarPoints(cx: number, cy: number, r: number, innerRatio = 0.2, minorRatio = 0.6): string {
  const pts: string[] = []
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI / 8) * i - Math.PI / 2
    let radius: number
    if (i % 2 === 1) radius = r * innerRatio
    else radius = (i / 2) % 2 === 0 ? r : r * minorRatio
    pts.push(`${(cx + Math.cos(angle) * radius).toFixed(2)},${(cy + Math.sin(angle) * radius).toFixed(2)}`)
  }
  return pts.join(' ')
}
