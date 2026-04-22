export function createSvgWithShadow(text: string, color: string = "blue"): string {
  return `
<svg width="250" height="100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
      <feOffset dx="2" dy="4" result="offsetblur" />
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.5" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" 
        fill="${color}" filter="url(#shadow)" font-family="sans-serif" font-size="24">
    ${text}
  </text>
</svg>`.trim();
}

if (import.meta.main) {
  console.log("\nSVG Gerado:");
  console.log(createSvgWithShadow("Deno Effects", "teal"));
}
