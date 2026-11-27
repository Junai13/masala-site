export interface SceneQuality {
  dust: number
  powder: number
  garnish: number
  reflection: boolean
  maxDpr: number
}

export function qualityFor(mobile: boolean, lowPower: boolean): SceneQuality {
  if (lowPower) return { dust: 350, powder: 2600, garnish: 6, reflection: false, maxDpr: 1.25 }
  if (mobile) return { dust: 500, powder: 4200, garnish: 8, reflection: false, maxDpr: 1.6 }
  return { dust: 1400, powder: 10000, garnish: 12, reflection: true, maxDpr: 2 }
}
