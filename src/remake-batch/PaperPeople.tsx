import type { CSSProperties } from 'react'
import atlas from './paper-people.png'

const boxes = [
  [124, 9, 131, 346], [489, 15, 118, 341], [832, 11, 143, 345], [1192, 8, 139, 348],
  [113, 370, 205, 348], [485, 375, 176, 344], [837, 368, 131, 350], [1196, 371, 151, 347],
  [95, 751, 194, 325], [461, 762, 184, 312], [840, 735, 129, 345], [1203, 726, 124, 358],
] as const

type Pose = 'stand' | 'gesture' | 'laptop' | 'phone' | 'holding' | 'raised'

function sticker(look: number, pose: Pose, glasses: boolean) {
  switch (pose) {
    case 'raised': return 11
    case 'holding': return 10
    case 'laptop': return look === 1 || look === 4 ? 9 : 8
    case 'gesture': return glasses || look === 1 ? 5 : 4
    case 'phone': return look === 0 ? 7 : 6
    case 'stand': return [0, 1, 3, 2, 1, 3][look]
  }
}

export function Person({
  look = 0, pose = 'stand', feature, style,
}: {
  look?: number; pose?: Pose; feature?: 'glasses' | 'private'; style?: CSSProperties
}) {
  const paletteIndex = Number.isFinite(look) ? Math.abs(Math.trunc(look)) % 6 : 0
  const [x, y, width, height] = boxes[sticker(paletteIndex, pose, feature === 'glasses')]
  const flip = pose === 'gesture' && feature === 'glasses'
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" style={{
      display: 'block', width: '100%', height: '100%', scale: flip ? '-1 1' : undefined,
      filter: 'drop-shadow(4px 7px 4px #27150f83)', ...style,
    }}>
      <svg width={width} height={height} viewBox={`${x} ${y} ${width} ${height}`} overflow="hidden">
        <image href={atlas} width={1448} height={1086} />
      </svg>
    </svg>
  )
}
