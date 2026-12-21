// Quality presets. Medium is the target for laptops with integrated graphics.
export const QUALITY = {
  low: {
    name: 'low', pixelRatio: 0.85, shadows: true, shadowSize: 1024, shadowRadius: 2, shadowRange: 45,
    bloom: false, ssao: false, npcCount: 26, drawDistance: 260, texSize: 256, antialias: false,
    pigeons: 30, flowersPerGarland: 10,
  },
  medium: {
    name: 'medium', pixelRatio: 1.0, shadows: true, shadowSize: 2048, shadowRadius: 3, shadowRange: 60,
    bloom: true, ssao: false, npcCount: 46, drawDistance: 420, texSize: 512, antialias: true,
    pigeons: 50, flowersPerGarland: 16,
  },
  high: {
    name: 'high', pixelRatio: 1.5, shadows: true, shadowSize: 4096, shadowRadius: 4, shadowRange: 75,
    bloom: true, ssao: true, npcCount: 70, drawDistance: 600, texSize: 512, antialias: true,
    pigeons: 70, flowersPerGarland: 22,
  },
};
export function detectDefaultQuality() {
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 900);
  return mobile ? 'low' : 'medium';
}
