import { type CSSProperties, type ReactNode } from 'react'
import { AbsoluteFill, Easing, Html5Video, Sequence, useCurrentFrame, useVideoConfig } from 'remotion'
import { ink, Paper, printFont, Pushpin, stampRed, step } from '../paper-ticket-board/PaperArtwork'
import corkTexture from '../paper-ticket-board/cork.jpg'
import { Person } from './PaperPeople'

export { ink, Paper, Person, printFont, Pushpin, stampRed, step }
export const sceneWidth = 1600
export const sceneHeight = 900
export const settle = Easing.bezier(0.19, 0.72, 0.21, 1)
const moveEase = Easing.bezier(0.35, 0.05, 0.19, 1)
export const slide = (time: number, start: number, end: number) => step(time, start, end, settle)
export const camera = (time: number, start: number, end: number) => step(time, start, end, moveEase)
export const mix = (a: number, b: number, progress: number) => a + (b - a) * progress

export function useSeconds() {
  const { fps } = useVideoConfig()
  return useCurrentFrame() / fps
}

export function Canvas({ children, background = '#21150e', style }: {
  children: ReactNode
  background?: string
  style?: CSSProperties
}) {
  const { width, height } = useVideoConfig()
  const scale = Math.min(width / sceneWidth, height / sceneHeight)
  return (
    <AbsoluteFill style={{ background, overflow: 'hidden', fontFamily: printFont, color: ink }}>
      <div style={{
        position: 'absolute', width: sceneWidth, height: sceneHeight, overflow: 'hidden',
        left: (width - sceneWidth * scale) / 2, top: (height - sceneHeight * scale) / 2,
        transformOrigin: 'top left', transform: 'scale(' + scale + ')', ...style,
      }}>{children}</div>
    </AbsoluteFill>
  )
}

export function Board({
  children, x = 0, y = 0, zoom = 1,
}: {
  children: ReactNode
  x?: number
  y?: number
  zoom?: number
}) {
  return (
    <Canvas background="#48271a">
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: 'url(' + corkTexture + ')',
        backgroundSize: '770px auto', backgroundPosition: x * 0.8 + 'px ' + y * 0.8 + 'px',
      }} />
      <AbsoluteFill style={{
        background: 'radial-gradient(ellipse at 48% 31%,#dc945c42 0%,transparent 58%,#3e1c0f6b 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, transformOrigin: '800px 450px',
        transform: 'translate(' + x + 'px,' + y + 'px) scale(' + zoom + ')',
      }}>{children}</div>
      <AbsoluteFill style={{
        pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 47%,transparent 61%,#1e100b65 103%)',
      }} />
    </Canvas>
  )
}

export function Appear({
  x, y, w, h, at = 0, duration = 0.45, dx = 0, dy = 110, tilt = 0, turn = -8,
  children, style,
}: {
  x: number; y: number; w: number; h: number; at?: number; duration?: number; dx?: number; dy?: number
  tilt?: number; turn?: number; children: ReactNode; style?: CSSProperties
}) {
  const time = useSeconds()
  const arrival = slide(time, at, at + duration)
  const jump = 1 - arrival
  return <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h,
    opacity: step(time, at, at + Math.min(0.15, duration)),
    transform: 'translate(' + dx * jump + 'px,' + dy * jump + 'px) rotate(' + (tilt + turn * jump) + 'deg)',
    ...style,
  }}>{children}</div>
}

export function PaperPlace({
  x, y, w, h, at, tilt = 0, fromX = 105, fromY = 120, flip = 48, duration = .48,
  children,
}: {
  x: number; y: number; w: number; h: number; at: number; tilt?: number
  fromX?: number; fromY?: number; flip?: number; duration?: number; children: ReactNode
}) {
  const time = useSeconds()
  if (time < at) return null
  const flight = step(time, at, at + duration, Easing.bezier(.27, .73, .2, 1))
  const rebound = Math.sin(Math.PI * step(time, at + duration, at + duration + .16))
  const lift = 1 - flight
  return <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h, transformOrigin: '50% 88%',
    opacity: step(time, at, at + .1),
    transform: `perspective(1050px) translate3d(${fromX * lift}px,${fromY * lift - rebound * 4}px,${lift * 27}px) rotateZ(${tilt + lift * (fromX > 0 ? 12 : -12)}deg) rotateX(${flip * lift - rebound * 2}deg)`,
    filter: lift > .02 ? `drop-shadow(${lift * 11}px ${lift * 19}px ${lift * 8}px #36170e6a)` : undefined,
  }}>{children}</div>
}

export function Sheet({ children, pin = false, pale = false, style }: {
  children: ReactNode; pin?: boolean; pale?: boolean; style?: CSSProperties
}) {
  return <>
    <Paper style={{ inset: 0, ...style }}>
      {pale && <AbsoluteFill style={{ background: '#fff9e961' }} />}
      {children}
    </Paper>
    {pin && <span style={{ position: 'absolute', left: '50%', top: -2 }}><Pushpin left={-11} top={0} /></span>}
  </>
}

export function Label({
  x, y, w, h = 61, at = 0, tilt = 0, dx, dy, text, color = ink, size = 30, pin = false,
}: {
  x: number; y: number; w: number; h?: number; at?: number; tilt?: number; dx?: number; dy?: number
  text: ReactNode; color?: string; size?: number; pin?: boolean
}) {
  return (
    <Appear x={x} y={y} w={w} h={h} at={at} tilt={tilt} dx={dx} dy={dy}>
      <Sheet pin={pin}>
        <div style={{
          position: 'absolute', inset: '9px 18px 6px', display: 'flex', alignItems: 'center',
          gap: 12, color, fontSize: size, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.15,
        }}>{text}</div>
      </Sheet>
    </Appear>
  )
}

export function RuledLines({ widths, color = '#796045', height = 5, gap = 12 }: {
  widths: readonly (string | number)[]
  color?: string
  height?: number
  gap?: number
}) {
  return <div style={{ display: 'grid', gap }}>
    {widths.map((width, index) => <i key={index} style={{ display: 'block', width, height, background: color, borderRadius: 2, opacity: 0.72 - index * 0.035 }} />)}
  </div>
}

export interface Shot<Key extends string> {
  key: Key
  name: string
  from: number
  to: number
  content: ReactNode
}

export function Shots<Key extends string>({ shots, shot }: { shots: readonly Shot<Key>[]; shot?: Key }) {
  const { fps } = useVideoConfig()
  if (shot) return shots.find((entry) => entry.key === shot)?.content ?? null
  return shots.map(({ key, name, from, to, content }) => {
    const start = Math.round(from * fps)
    return <Sequence key={key} name={name} from={start} durationInFrames={Math.round(to * fps) - start} layout="none">{content}</Sequence>
  })
}

export function RollSlot({ title, source, startAt = 0 }: { title: string; source?: string; startAt?: number }) {
  const { fps } = useVideoConfig()
  const pulse = slide(useSeconds(), 0, 0.42)
  if (source) return <AbsoluteFill style={{ background: '#10141a' }}>
    <Html5Video src={source} trimBefore={Math.round(startAt * fps)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </AbsoluteFill>
  return <Canvas background="#171a1c">
    <AbsoluteFill style={{
      background: 'radial-gradient(ellipse at 49% 41%,#344f4c,#182728 39%,#161718 76%),#161718',
    }} />
    <div style={{ position: 'absolute', inset: '105px 188px', border: '1px solid #758a7d4a', borderRadius: 3 }}>
      <div style={{ position: 'absolute', width: 294, height: 310, left: '50%', top: 96, transform: 'translateX(-50%)', opacity: 0.23 + pulse * 0.22 }}>
        <Person look={1} pose="laptop" feature="glasses" />
      </div>
      <div style={{
        position: 'absolute', left: 27, top: 22, color: '#bed7c7', fontSize: 24, fontWeight: 700,
        letterSpacing: '0.11em',
      }}>口播插槽</div>
      <div style={{ position: 'absolute', left: 27, right: 27, bottom: 30, color: '#eef1e9', fontSize: 37, fontWeight: 800, textAlign: 'center' }}>{title}</div>
    </div>
  </Canvas>
}
