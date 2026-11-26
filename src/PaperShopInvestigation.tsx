import { Appear, Board, camera, ink, Label, mix, Person, RollSlot, RuledLines, Sheet, Shots, slide, stampRed, useSeconds, type Shot } from './remake-batch/PaperScene'

const items = [
  { title: '给钱就做', note: '文字提纲 / 视觉整理', color: '#b87929', price: '0.30', icon: '纸' },
  { title: '演示排版', note: '课程汇报 / 商务提案', color: '#8a7c55', price: '8', icon: '排' },
  { title: '快速交付', note: '简报设计 / 配图', color: '#9c5364', price: '1,000', icon: '快' },
  { title: 'PPT 定制', note: '模板和图表另计', color: '#397575', price: '30', icon: '图' },
]

export function SearchResultPaper({ pagePrice = 5 }: { pagePrice?: number } = {}) {
  const time = useSeconds()
  return <Board x={mix(179, 0, camera(time, 0, 1.4))} zoom={mix(1.13, 1, camera(time, 0.7, 2.4))}>
    <Label x={603} y={93} w={343} h={58} tilt={-2} at={0.27} text="⌕　代做 PPT" pin />
    <div style={{ position: 'absolute', top: 33, left: 155, width: 1300, height: 178, borderTop: '2px solid #8d392c', transform: 'rotate(-14deg)' }} />
    {items.map((item, i) => (
      <Appear key={item.title} x={191 + 311 * i} y={189 + (i % 2) * 25} w={279} h={512} at={0.66 + i * 0.56} tilt={[-4, -1, 2, 4][i]} dx={91} dy={200}>
        <Sheet pin pale>
          <div style={{ position: 'absolute', inset: '15px 15px 166px', borderRadius: 9, overflow: 'hidden', background: 'radial-gradient(ellipse at 60% 40%,#f7d38775,transparent 65%),' + item.color }}>
            <div style={{ position: 'absolute', inset: '27px 27px 32px', border: '2px solid #f4dfad77', borderRadius: 9, transform: 'rotate(-8deg)' }} />
            <span style={{ position: 'absolute', top: 20, right: 21, color: '#fff1d2', fontSize: 145, fontWeight: 950, opacity: 0.34 }}>{item.icon}</span>
            <b style={{
              position: 'absolute', left: 20, bottom: 27, right: 11, color: '#fff1cc', fontSize: 53, lineHeight: 0.99,
              letterSpacing: '-0.1em', textShadow: '3px 3px 0 #39291cad',
            }}>{item.title}</b>
          </div>
          <div style={{ position: 'absolute', left: 22, top: 363, right: 22, fontSize: 22, fontWeight: 800 }}>{item.note}</div>
          <div style={{ position: 'absolute', left: 22, bottom: 39, color: stampRed, fontSize: 30, fontWeight: 920 }}>¥{item.price}</div>
        </Sheet>
      </Appear>
    ))}
    <Label x={454} y={574} w={768} h={149} tilt={-9} at={3.55} dx={283} dy={150} text={
      <span style={{ fontSize: 49, marginLeft: 95 }}>主流 ¥ <b style={{ color: stampRed, fontSize: 99 }}>{pagePrice}</b> / 页</span>
    } />
  </Board>
}

export function StoreQuotePaper({ prices = [50, 160] }: { prices?: readonly [number, number] } = {}) {
  const time = useSeconds()
  return <Board zoom={mix(1.10, 1, camera(time, 0, 1.35))}>
    {[0, 1].map((index) => (
      <Appear key={index} x={223 + index * 632} y={145} w={500} h={487} at={index * 0.28} tilt={index ? 2.5 : -2.5} dy={180}>
        <Sheet pin pale>
          <b style={{ position: 'absolute', top: 29, left: 33, fontSize: 34 }}>店 {index + 1}</b>
          <div style={{ position: 'absolute', width: 150, height: 239, left: 33, top: 86 }}><Person look={index === 0 ? 2 : 1} pose="phone" /></div>
          <div style={{ position: 'absolute', width: 167, height: 219, left: 234, top: 110, transform: 'rotate(9deg)', background: '#b9bc9b', padding: 19, boxShadow: '6px 9px 15px #5b3d2870' }}>
            <b style={{ fontSize: 25 }}>PPT</b><br /><br /><RuledLines widths={[104, 116, 76, 111]} />
          </div>
          <div style={{
            position: 'absolute', left: 7, right: 7, top: 278 + (1 - slide(time, 0.58 + index * 0.27, 0.95 + index * 0.27)) * 85,
            bottom: 1, background: 'linear-gradient(150deg,#bc8e51,#9b6737)', clipPath: 'polygon(0 8%,24% 8%,30% 1%,59% 1%,64% 8%,100% 8%,100% 100%,0 100%)',
          }}>
            <span style={{ position: 'absolute', width: 98, height: 28, left: 191, top: 68, border: '2px solid #835535', background: '#cdaa7155', borderRadius: '21px' }} />
          </div>
        </Sheet>
      </Appear>
    ))}
    <Label x={646} y={111} w={388} at={1.48} tilt={-1} text="100% 好评" color={stampRed} pin />
    <Label x={687} y={322} w={230} h={110} at={0.89} tilt={-0.8} text={<span>成交量<br /><b style={{ color: stampRed }}>近 300</b> 单</span>} pin />
    {prices.map((price, index) => <Label key={index} x={247 + 655 * index} y={598} w={204} h={87} at={2.55 + index * 0.91} tilt={index ? 4 : -4}
      text={<span>¥ <b style={{ fontSize: 49 }}>{price}</b></span>} color={stampRed} />)}
  </Board>
}

export function PaperInterview({ seller = '卖家', buyer = '客户' }: { seller?: string; buyer?: string } = {}) {
  return <Board>
    <div style={{ position: 'absolute', inset: 0, filter: 'blur(7px)', opacity: 0.35 }}>
      <StoreQuotePaper />
    </div>
    <Appear x={36} y={268} w={500} h={656} at={0} dy={155} dx={-95}><Person look={0} pose="gesture" /></Appear>
    <Appear x={1098} y={231} w={472} h={691} at={0.18} dy={170} dx={110}><Person look={1} pose="gesture" feature="glasses" /></Appear>
    <Label x={168} y={178} w={175} at={0.28} text={seller} tilt={-3} pin />
    <Label x={1251} y={156} w={170} at={0.32} text={buyer} tilt={2} pin />
    <Label x={527} y={282} w={546} h={91} at={0.63} text="这个是手工，还是 AI？" size={36} tilt={-2} />
    <Label x={553} y={418} w={463} h={83} at={2.18} text="手工，预计 1–2 天。" size={34} color={stampRed} tilt={1.9} />
  </Board>
}

const slideModules = ['研发', '生产', '供应链']
function PrintedSlide({ reveal, dark = false, alternate = false }: { reveal: number; dark?: boolean; alternate?: boolean }) {
  if (dark) {
    return <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', color: '#d9edfa',
      background: 'radial-gradient(ellipse at 55% 48%,#1f5291 0%,#122d51 32%,#0b132a 74%)',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle,#86d6fb 1px,transparent 2px) 0 0/64px 52px', opacity: .25 }} />
      {alternate ? <div style={{ position: 'absolute', left: 140, right: 130, top: 156, display: 'grid', gap: 24 }}>
        <strong style={{ fontSize: 51 }}>能力地图 / 业务拆解</strong>
        {[96, 52, 79, 61].map((width, i) => <i key={i} style={{ width: width + '%', height: 24, background: '#74bdf77a' }} />)}
      </div> : <>
        <div style={{ position: 'absolute', top: 155, left: 413, width: 412, height: 412, borderRadius: '50%', border: '2px solid #56befe87', boxShadow: '0 0 130px #4888d8a8,inset 0 0 135px #4f96ecc4' }} />
        <strong style={{ position: 'absolute', left: 66, right: 66, top: 259, fontSize: 68, textAlign: 'center' }}>AI 与工作流程</strong>
        <span style={{ position: 'absolute', left: 0, right: 0, top: 369, textAlign: 'center', fontSize: 29, letterSpacing: '0.18em' }}>方案展示 / 视觉示意</span>
      </>}
      <strong style={{ position: 'absolute', right: 95, top: 91, color: '#e4e7f274', fontSize: 62, rotate: '-8deg' }}>示例水印</strong>
    </div>
  }
  return <div style={{
    position: 'absolute', inset: 0, background: '#ece5cf', color: '#233842',
    backgroundImage: 'linear-gradient(114deg,#fff5de,#cfcdc0)',
  }}>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 55, fontSize: 52, fontWeight: 900, opacity: 1 - reveal, transform: 'translateY(' + -79 * reveal + 'px)' }}>制造业新流程 · AI 进入生产现场</div>
    <div style={{ position: 'absolute', top: 156, left: 58, right: 58, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 32 }}>
      {slideModules.map((module, i) => <div key={module} style={{ height: 272, background: '#e5e0d1', boxShadow: '0 0 0 1px #49616b28', position: 'relative' }}>
        <div style={{ position: 'absolute', right: 1, top: 0, bottom: 0, width: '58%', background: 'linear-gradient(150deg,#97aeb3,#3a5361 70%,#b2b8b7)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: '23px -18px', transform: 'skewY(-13deg)', background: 'repeating-linear-gradient(0deg,#87a0a2 0 8px,#3e5c66 9px 16px,#809693 16px 25px)' }} />
        </div>
        <div style={{ position: 'absolute', left: 18, top: 30, opacity: 1 - reveal, transform: 'translateY(' + (i - 1) * reveal * 146 + 'px)' }}>
          <strong style={{ fontSize: 47 }}>0{i + 1}</strong><br /><b style={{ fontSize: 26 }}>{module}</b>
        </div>
      </div>)}
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 454, bottom: 0, color: '#d7dfd9', background: 'linear-gradient(125deg,#162d41 6%,#294752 63%,#a0a59b)' }}>
      <div style={{ position: 'absolute', left: 79, top: 45, fontSize: 29, opacity: 1 - reveal, transform: 'translateY(' + 108 * reveal + 'px)' }}>从需求到交付 · 行业工作流程</div>
      <div style={{ position: 'absolute', left: 86, top: 117, display: 'flex', gap: 47, color: '#b3beb7', opacity: .56 }}>
        {['◎', '▤', '⌬', '◴', '⚙', '⌁'].map((mark) => <span key={mark} style={{ fontSize: 32 }}>{mark}</span>)}
      </div>
      <div style={{ position: 'absolute', bottom: 32, left: 86, color: '#91a4ae', fontSize: 20, letterSpacing: '0.07em', opacity: .37 }}>DEMO MARK / 预览水印</div>
    </div>
  </div>
}

export function PaperMagnifier() {
  const time = useSeconds()
  const reveal = slide(time, 2.60, 3.36)
  const inLens = slide(time, 4.82, 5.28)
  const sweep = camera(time, 5.1, 6.66)
  const aim = camera(time, 6.66, 8.55)
  const board = { x: 165, y: 69, width: 1267, height: 703 }
  const magnification = 1.65
  const radius = 119
  const x = mix(1359, 327, sweep) + 120 * aim
  const y = mix(294, 645, sweep) + 26 * aim
  return <Board zoom={mix(0.94, 1.05, camera(time, 1.06, 3.32))}>
    <Appear x={board.x - 17} y={board.y - 16} w={board.width + 34} h={board.height + 33} at={0} dy={170} tilt={-0.7}>
      <Sheet pin pale><div style={{ position: 'absolute', inset: 17 }}><PrintedSlide reveal={reveal} /></div></Sheet>
    </Appear>
    <Label x={195} y={771} w={161} h={69} at={0.19} text="¥ 50" color={stampRed} size={40} tilt={-4} />
    <div style={{ position: 'absolute', left: x - radius, top: y - radius, width: radius * 2, height: radius * 2, opacity: inLens, filter: 'drop-shadow(6px 12px 9px #23190eb5)' }}>
      <div style={{ position: 'absolute', left: 158, top: 194, width: 48, height: 183, borderRadius: 21, transformOrigin: '24px 0', rotate: '-41deg', border: '4px solid #543b25', background: 'linear-gradient(90deg,#513724,#9c7750 43%,#5e452d)' }} />
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: '50%', border: '9px solid #8b7249', boxShadow: 'inset 0 0 19px #151e2b77', background: '#172b3f' }}>
        <div style={{
          position: 'absolute', left: radius - 9 + (board.x - x) * magnification, top: radius - 9 + (board.y - y) * magnification,
          width: board.width, height: board.height, transform: 'scale(' + magnification + ')', transformOrigin: 'top left',
        }}><PrintedSlide reveal={reveal} /></div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(137deg,#d0eafa2b,transparent 47%,#11213628)' }} />
      </div>
    </div>
  </Board>
}

function DarkPaperSamples() {
  const time = useSeconds()
  return <Board x={-978 * camera(time, 1.1, 3.25)}>
    {[0, 1].map((index) => <Appear key={index} x={265 + 1104 * index} y={160} w={1043} h={569} at={0.03 + index * .55} tilt={index ? 2 : -2}>
      <Sheet pin pale><div style={{ position: 'absolute', inset: 14 }}><PrintedSlide reveal={1} dark alternate={index === 1} /></div></Sheet>
    </Appear>)}
    <Label x={170} y={77} w={184} h={72} at={0.08} text="¥ 160" color={stampRed} size={39} tilt={-4} />
  </Board>
}

function FeedbackPaper() {
  const time = useSeconds()
  return <Board zoom={1 + 0.23 * camera(time, 7.15, 8.6)}>
    <div style={{ position: 'absolute', inset: 0, filter: 'blur(5px)', opacity: .47 }}><DarkPaperSamples /></div>
    <Appear x={15} y={273} w={472} h={640} at={0.06} dy={151} dx={-135}><Person look={0} pose="phone" feature="private" /></Appear>
    <Appear x={1119} y={224} w={443} h={706} at={0.22} dy={119} dx={134}><Person look={1} pose="gesture" feature="glasses" /></Appear>
    {['背景太乱，重点读不清', '有几处图像需要核对', '核心信息请再突出'].map((text, index) =>
      <Label key={text} x={472 + index * 14} y={133 + index * 88} w={615} h={68} at={0.53 + index * .51} text={text} size={34} tilt={index % 2 ? -1 : 1} />)}
    <Label x={547} y={422} w={459} h={67} at={2.68} text="好的，按点修改。" color={stampRed} size={30} tilt={-1.5} />
    <Appear x={507} y={355} w={590} h={433} at={4.3} dy={329} dx={34} tilt={1.6}>
      <Sheet pin>
        <div style={{ position: 'absolute', inset: '46px 40px', color: ink }}>
          <strong style={{ fontSize: 37, borderBottom: '2px solid #a57e55', paddingBottom: 8 }}>交付说明</strong>
          <p style={{ fontSize: 24, lineHeight: 1.5 }}>交付后可按原需求进行小范围调整。新增内容和风格重做由双方确认范围。</p>
          <RuledLines widths={['94%', '89%', '77%', '91%']} height={5} gap={17} />
          <span style={{ display: 'inline-block', marginTop: 26, color: stampRed, fontSize: 24, fontWeight: 900 }}>反馈与修改范围</span>
        </div>
      </Sheet>
    </Appear>
  </Board>
}

type InvestigationShot = 'intro' | 'search' | 'stores' | 'interview' | 'magnifier' | 'samples' | 'feedback'

export function PaperShopInvestigation({ shot, aRollSrc, pagePrice, prices }: {
  shot?: InvestigationShot
  aRollSrc?: string
  pagePrice?: number
  prices?: readonly [number, number]
} = {}) {
  const trimStart = 2
  const shots: Shot<InvestigationShot>[] = [
    { key: 'intro', name: '口播 · 实测下单', from: trimStart, to: 2.70, content: <RollSlot title="我们决定亲自当一次客户" source={aRollSrc} startAt={trimStart} /> },
    { key: 'search', name: '商品截图和主流价', from: 2.70, to: 9.73, content: <SearchResultPaper pagePrice={pagePrice} /> },
    { key: 'stores', name: '两家店的价格对照', from: 9.73, to: 15.83, content: <StoreQuotePaper prices={prices} /> },
    { key: 'interview', name: '纸偶对话', from: 15.83, to: 21.50, content: <PaperInterview /> },
    { key: 'magnifier', name: 'PPT 拆层与放大镜', from: 21.50, to: 31.35, content: <PaperMagnifier /> },
    { key: 'samples', name: '另一份样张', from: 31.35, to: 36.20, content: <DarkPaperSamples /> },
    { key: 'feedback', name: '反馈条与条款', from: 36.20, to: 46.07, content: <FeedbackPaper /> },
  ]
  return <Shots shot={shot} shots={shots.map((item) => ({ ...item, from: item.from - trimStart, to: item.to - trimStart }))} />
}
