import type { CSSProperties, ReactNode } from 'react'
import { Easing, interpolate } from 'remotion'
import paperTexture from './paper.jpg'

export const ink = '#302316'
export const stampRed = '#a62f24'
export const printFont = '"Microsoft YaHei UI", "PingFang SC", "Noto Sans CJK SC", sans-serif'
export const step = (time: number, start: number, end: number, easing = Easing.linear) =>
  interpolate(time, [start, end], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing })

const paperFill = 'linear-gradient(128deg, #fff6da4d, #bc90452b), url(' + paperTexture + ')'

export function Paper({
  children, style, tint = paperFill, edge = 'polygon(0.3% 1.5%, 98.9% 0%, 100% 7%, 99.5% 98.6%, 98% 100%, 0 99%)',
}: {
  children: ReactNode
  style?: CSSProperties
  tint?: string
  edge?: string
}) {
  return (
    <div style={{ position: 'absolute', filter: 'drop-shadow(3px 6px 3px #2f150e77)', ...style }}>
      <div style={{
        position: 'absolute', inset: 0, clipPath: edge, backgroundImage: tint,
        backgroundColor: '#ecdbb3', backgroundSize: 'auto, 420px auto',
        boxShadow: 'inset 0 0 0 1px #f7dec583, inset 0 -3px 6px #63411c29',
      }}>
        {children}
      </div>
    </div>
  )
}

export function Pushpin({ left, top }: { left: number; top: number }) {
  return <span style={{
    position: 'absolute', left, top, width: 23, height: 23, borderRadius: '50%',
    background: 'radial-gradient(circle at 32% 28%, #f68467 0, #bb3325 30%, #822418 66%, #50170e 100%)',
    boxShadow: '4px 6px 6px #32170887, 1px 1px 0 #7d210f',
  }} />
}

export function MarketPoster({ title, label }: { title: string; label: string }) {
  return (
    <div style={{ position: 'absolute', left: 181, top: 104, width: 325, height: 558, transform: 'rotate(-5deg)' }}>
      <Paper style={{ inset: 0 }} edge="polygon(2% 1%, 93% 0, 99.5% 2%, 98% 98%, 90% 100%, 0 97%)">
        <div style={{
          position: 'absolute', inset: '27px 24px', border: '1px solid #9a6b3c56',
          background: 'linear-gradient(150deg,#fff2d25a 0%,transparent 64%,#8d4d191b)',
        }} />
        <div style={{ position: 'absolute', left: 48, top: 78, width: 228, height: 228 }}>
          <div style={{
            position: 'absolute', inset: '2px 0 5px 4px', borderRadius: '48% 54% 45% 51%',
            transform: 'rotate(-10deg)', background: '#da9a35', border: '2.5px solid #784919',
            boxShadow: 'inset 0 0 24px #ab6e35aa, 3px 7px 0 #61441b38',
          }} />
          <div style={{
            position: 'absolute', inset: '10px 9px 13px 13px', borderRadius: '49% 50% 47% 49%',
            border: '1.5px dashed #8c531c99', transform: 'rotate(-7deg)',
          }} />
          <div style={{
            position: 'absolute', left: 65, top: 56, width: 105, height: 129,
            rotate: '-10deg', clipPath: 'polygon(0 0, 16% 4%, 33% 0, 50% 4%, 67% 0, 83% 4%, 100% 0, 98% 94%, 83% 100%, 67% 96%, 48% 100%, 32% 96%, 17% 100%, 0 96%)',
            background: paperFill, filter: 'drop-shadow(3px 6px 1px #44260872)',
          }}>
            <div style={{ position: 'absolute', inset: '21px 17px', display: 'grid', placeContent: 'start', gap: 9 }}>
              {[52, 65, 45, 63].map((width, index) =>
                <span key={index} style={{ width, height: index === 0 ? 8 : 4, background: '#70461d' }} />)}
            </div>
            <span style={{ position: 'absolute', right: 13, bottom: 15, color: stampRed, fontSize: 28, fontWeight: 900 }}>✓</span>
          </div>
        </div>
        <strong style={{
          position: 'absolute', left: 23, right: 23, top: 330, textAlign: 'center',
          color: '#2c2016', fontSize: Math.min(65, 263 / Math.max(title.length, 1)), fontWeight: 900,
          letterSpacing: '-0.075em', lineHeight: 1.14,
        }}>{title}</strong>
        <span style={{ position: 'absolute', left: 32, right: 32, top: 435, textAlign: 'center', color: '#63412a', fontSize: 22, fontWeight: 750, letterSpacing: '0.12em' }}>{label}</span>
        <div style={{ position: 'absolute', left: 92, right: 92, top: 480, borderTop: '2px dashed #a878405f' }} />
      </Paper>
      <Pushpin left={153} top={15} />
    </div>
  )
}

export function Ticket({ index, style, lift }: { index: number; style: CSSProperties; lift: number }) {
  return (
    <div style={{
      position: 'absolute', left: 0, top: 0, width: 66, height: 49,
      filter: 'drop-shadow(' + (2 + lift * 8) + 'px ' + (3 + lift * 12) + 'px ' + (1 + lift * 3) + 'px #32160bc2)',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        clipPath: 'polygon(0 1%, 15% 4%, 28% 0, 43% 4%, 57% 0, 71% 3%, 87% 0, 100% 3%, 100% 97%, 84% 95%, 69% 100%, 55% 96%, 39% 100%, 24% 96%, 12% 100%, 0 95%)',
        backgroundImage: 'linear-gradient(155deg, #fff5d085, #a9742525), url(' + paperTexture + ')',
        backgroundSize: 'auto, 250px auto',
      }}>
        <div style={{ position: 'absolute', left: 7, right: 7, top: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[41 + index % 5, 49, 33 + index % 7, 45, 29].map((length, line) =>
            <span key={line} style={{ height: line === 0 ? 2.3 : 1.4, width: length, background: line === 0 ? '#726044b8' : '#7e694c8c' }} />)}
        </div>
        <div style={{ position: 'absolute', right: 9, bottom: 7, width: 13, height: 2, background: '#a27246' }} />
      </div>
    </div>
  )
}

export function GoldBlock({ style }: { style: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 58, height: 33, filter: 'drop-shadow(3px 5px 2px #442209a3)', ...style }}>
      <div style={{
        position: 'absolute', inset: 0, clipPath: 'polygon(12% 0, 88% 0, 100% 74%, 94% 100%, 6% 100%, 0 74%)',
        background: 'linear-gradient(175deg,#f2c253 0%,#d2962c 36%,#b77922 72%,#915014 77%,#ba7825 90%,#9c5616 100%)',
      }} />
      <div style={{ position: 'absolute', inset: '6px 9px 11px', border: '1px solid #925e21b2', transform: 'skewX(-8deg)', background: '#f0be4352' }} />
      <span style={{ position: 'absolute', left: 22, top: 5, fontSize: 12, fontFamily: 'Georgia, serif', fontWeight: 700, color: '#9a651e' }}>◆</span>
    </div>
  )
}
