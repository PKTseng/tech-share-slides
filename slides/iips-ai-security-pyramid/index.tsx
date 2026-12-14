import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

export const design: DesignSystem = {
  palette: { bg: '#ffffff', text: '#1a1a1a', accent: '#d8737b' },
  fonts: {
    display: '"Segoe Print", "Ink Free", "Bradley Hand", "Comic Sans MS", "Microsoft JhengHei", cursive',
    body: '"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Heiti TC", system-ui, sans-serif',
  },
  typeScale: { hero: 96, body: 30 },
  radius: 20,
};

// 設計系統以外的顏色與字型
const muted = '#6f6f6f';
const faint = '#c4c4c4';
const pinkSoft = '#fbeef0';
const panel = '#f6f6f4';
const mono = 'Consolas, "SF Mono", Menlo, monospace';

const PAD = 120;

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
};

// ── 共用元件 ──────────────────────────────────────────────

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        bottom: 40,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 22,
        color: faint,
      }}
    >
      <span>讓 AI 寫的程式，一開始就符合資安規範</span>
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

// 每頁上方：小標籤＋結論句標題
const Header = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <div style={{ position: 'absolute', left: PAD, right: PAD, top: 96 }}>
    <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.08em' }}>
      {eyebrow}
    </div>
    <h2 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.25, margin: '12px 0 0' }}>{title}</h2>
  </div>
);

// 可以直接念的重點：粗體開頭＋一句完整說明
const Point = ({ lead, children }: { lead: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 18, fontSize: 'var(--osd-size-body)', lineHeight: 1.6 }}>
    <span style={{ color: 'var(--osd-accent)', fontWeight: 800, flexShrink: 0 }}>▸</span>
    <span>
      <b>{lead}：</b>
      {children}
    </span>
  </div>
);

const Col = ({
  left = PAD,
  top = 270,
  width,
  gap = 28,
  children,
}: {
  left?: number;
  top?: number;
  width: number;
  gap?: number;
  children: ReactNode;
}) => (
  <div style={{ position: 'absolute', left, top, width, display: 'flex', flexDirection: 'column', gap }}>
    {children}
  </div>
);

// 右側「專案裡的檔案」面板
const FilePanel = ({ title = '專案裡的檔案', children }: { title?: string; children: ReactNode }) => (
  <div
    style={{
      position: 'absolute',
      left: 1200,
      right: PAD,
      top: 270,
      background: panel,
      borderRadius: 'var(--osd-radius)',
      padding: '28px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
    }}
  >
    <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>{title}</div>
    {children}
  </div>
);

const FileRef = ({ dir, name, desc }: { dir?: string; name: string; desc: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
    {dir && <div style={{ fontFamily: mono, fontSize: 20, color: muted }}>{dir}</div>}
    <div style={{ fontFamily: mono, fontSize: 22, fontWeight: 700 }}>{name}</div>
    <div style={{ fontSize: 22, color: '#444', lineHeight: 1.4 }}>{desc}</div>
  </div>
);

const FuncRef = ({ task, func, file }: { task: string; func: string; file: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
    <div style={{ fontSize: 24, fontWeight: 700 }}>{task}</div>
    <div style={{ fontFamily: mono, fontSize: 22, color: 'var(--osd-accent)' }}>{func}</div>
    <div style={{ fontFamily: mono, fontSize: 19, color: muted }}>{file}</div>
  </div>
);

// 程式碼／終端機範例框
const CodeBox = ({ label, children }: { label: string; children: ReactNode }) => (
  <div
    style={{
      background: '#1f1f1f',
      color: '#e8e8e8',
      borderRadius: 14,
      padding: '18px 26px',
      fontFamily: mono,
      fontSize: 22,
      lineHeight: 1.6,
      whiteSpace: 'pre',
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-body)', fontSize: 20, color: '#9a9a9a', marginBottom: 6 }}>{label}</div>
    {children}
  </div>
);
const Bad = ({ children }: { children: ReactNode }) => <div style={{ color: '#ff8f8f' }}>{children}</div>;
const Good = ({ children }: { children: ReactNode }) => <div style={{ color: '#9be39b' }}>{children}</div>;
const Dim = ({ children }: { children: ReactNode }) => <div style={{ color: '#9a9a9a' }}>{children}</div>;

const Nb = ({ children }: { children: ReactNode }) => <span style={{ whiteSpace: 'nowrap' }}>{children}</span>;

const Bullet = ({ children, size = 28 }: { children: ReactNode; size?: number }) => (
  <div style={{ display: 'flex', gap: 14, fontSize: size, lineHeight: 1.55 }}>
    <span style={{ color: 'var(--osd-accent)', fontWeight: 800 }}>▸</span>
    <span>{children}</span>
  </div>
);

const Demo = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      fontSize: 24,
      color: 'var(--osd-accent)',
      background: pinkSoft,
      borderRadius: 12,
      padding: '12px 18px',
      lineHeight: 1.5,
    }}
  >
    {children}
  </div>
);

const Source = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'absolute', left: PAD, top: 945, fontSize: 20, color: muted }}>{children}</div>
);

// 時間線卡片（緣起頁、頻道規模頁）
const TimeCard = ({
  when,
  title,
  highlight = false,
  children,
}: {
  when: string;
  title: string;
  highlight?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      background: highlight ? pinkSoft : panel,
      borderRadius: 'var(--osd-radius)',
      borderTop: `8px solid ${highlight ? 'var(--osd-accent)' : faint}`,
      padding: '28px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    <div style={{ fontSize: 24, fontWeight: 800, color: highlight ? 'var(--osd-accent)' : muted }}>{when}</div>
    <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>{title}</div>
    <div style={{ fontSize: 24, lineHeight: 1.6, color: '#333' }}>{children}</div>
  </div>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <div style={{ fontSize: 60, fontWeight: 900, color: 'var(--osd-accent)', lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 24, color: muted }}>{label}</div>
  </div>
);

// 演講頁的概念卡
const Concept = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <div
    style={{
      background: panel,
      borderRadius: 'var(--osd-radius)',
      padding: '24px 26px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 30, color: 'var(--osd-accent)', lineHeight: 1 }}>{n}</div>
    <div style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.35 }}>{title}</div>
    <div style={{ fontSize: 23, lineHeight: 1.55, color: '#333' }}>{children}</div>
  </div>
);

// 倒三角每一層：層名＋講者的做法
const LayerRow = ({
  n,
  name,
  children,
  color = 'var(--osd-accent)',
}: {
  n: string;
  name: string;
  children: ReactNode;
  color?: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '170px 1fr',
      gap: 20,
      alignItems: 'baseline',
      paddingBottom: 14,
      borderBottom: `2px solid ${panel}`,
      color: 'var(--osd-text)',
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 800 }}>
      <span style={{ color }}>{n}</span> {name}
    </div>
    <div style={{ fontSize: 24, lineHeight: 1.5 }}>{children}</div>
  </div>
);

// 封面議程
const Agenda = ({ n, children }: { n: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 22, alignItems: 'baseline' }}>
    <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, color: 'var(--osd-accent)', fontWeight: 700 }}>
      {n}
    </span>
    <span style={{ fontSize: 30, lineHeight: 1.4 }}>{children}</span>
  </div>
);

// 判斷規則的一列
const DecideRow = ({ when, result, tone }: { when: string; result: string; tone: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 230px', gap: 16, alignItems: 'center', fontSize: 25 }}>
    <span>{when}</span>
    <span style={{ fontWeight: 800, color: tone }}>{result}</span>
  </div>
);

// 深色重點橫幅
const Banner = ({ top, children }: { top: number; children: ReactNode }) => (
  <div
    style={{
      position: 'absolute',
      left: PAD,
      right: PAD,
      top,
      background: 'var(--osd-text)',
      color: '#fff',
      borderRadius: 'var(--osd-radius)',
      padding: '28px 44px',
      fontSize: 31,
      lineHeight: 1.5,
    }}
  >
    {children}
  </div>
);
const Hi = ({ children }: { children: ReactNode }) => (
  <span style={{ color: '#f3a9b0', fontWeight: 800 }}>{children}</span>
);

// ── 01 封面 ──────────────────────────────────────────────

const Cover: Page = () => (
  <div style={fill}>
    <div style={{ position: 'absolute', left: PAD + 40, top: 230, width: 1000 }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.12em' }}>
        技術分享 · AI 輔助開發
      </div>
      <h1 style={{ fontSize: 'var(--osd-size-hero)', fontWeight: 900, lineHeight: 1.25, margin: '36px 0 0' }}>
        讓 AI 寫的程式
        <br />
        一開始就符合資安規範
      </h1>
      <p style={{ fontSize: 34, color: muted, margin: '40px 0 0', lineHeight: 1.5 }}>
        從 AI Engineer 的一場演講，到 IIPS 前端的導入實作
      </p>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 1240,
        right: PAD,
        top: 300,
        borderLeft: '4px solid var(--osd-accent)',
        paddingLeft: 44,
        display: 'flex',
        flexDirection: 'column',
        gap: 34,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.08em' }}>今天會講</div>
      <Agenda n="01">為什麼今年做前端資安</Agenda>
      <Agenda n="02">在 AI Engineer 學到的五層防線</Agenda>
      <Agenda n="03">IIPS 前端怎麼一層層落地</Agenda>
    </div>
    <div style={{ position: 'absolute', left: PAD + 40, bottom: 110, fontSize: 30, color: muted }}>
      曾伯凱 Ken Tseng · 2026.12
    </div>
  </div>
);

// ── 02 緣起 ─────────────────────────────────────────────

const Origin: Page = () => (
  <div style={fill}>
    <Header eyebrow="緣起" title="從前端效能，轉向前端資安" />
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 270,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 28,
      }}
    >
      <TimeCard when="2025 年" title="架構調整與效能優化">
        技術重心放在前端架構調整，以及頁面效能優化。
      </TimeCard>
      <TimeCard when="2025 年底" title="IDTT 員工大會" highlight>
        Peter 一再強調公司的資安，資安成為優先事項。
      </TimeCard>
      <TimeCard when="2026 上半年" title="前端資安調整">
        開始針對前端的資安做法逐項調整。
      </TimeCard>
      <TimeCard when="2026 下半年" title="整合進開發流程" highlight>
        <Nb>11/11　AI 資安規則上線</Nb>
        <br />
        <Nb>11/30　AI Code Review</Nb>
        <br />
        <Nb>12/06　ESLint 資安閘道</Nb>
        <br />
        <Nb>12/09　規則標上 ASVS 條號</Nb>
      </TimeCard>
    </div>
    <Banner top={680}>
      <b>下半年遇到的問題：</b>AI 寫程式越來越快，要怎麼讓 AI 寫出來的程式，<Hi>一開始就符合資安規範？</Hi>
    </Banner>
    <Footer />
  </div>
);

// ── 03 學習來源：AI Engineer ──────────────────────────────

const Channel: Page = () => (
  <div style={fill}>
    <Header eyebrow="學習來源 · YouTube @aiDotEngineer" title="AI Engineer：三年內從一場研討會長到一年 10 場" />
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 270,
        background: pinkSoft,
        borderRadius: 'var(--osd-radius)',
        padding: '26px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        fontSize: 27,
        lineHeight: 1.55,
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.5 }}>
        把為全球頂尖 AI 人才辦的高含金量研討會，變成<span style={{ color: 'var(--osd-accent)' }}>全球數百萬人</span>在 YouTube 上最好的免費學習資源。
      </div>
      <div style={{ fontSize: 20, color: muted, lineHeight: 1.5 }}>
        原文：“We turn high signal in-person events for the top AI engineers, founders, leaders, and researchers in the world into the best free
        learning opportunities for millions around the world here on YouTube.” — YouTube @aiDotEngineer 頻道說明
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 510,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 28,
      }}
    >
      <TimeCard when="2023" title="第一場 Summit">
        原本規劃 500 人，24 小時內就有 1,000 人以上預先報名。
      </TimeCard>
      <TimeCard when="2024" title="第一屆 World's Fair">
        3,000 人以上參加，150 場以上議程。
      </TimeCard>
      <TimeCard when="2025" title="一年 4 場">
        紐約、舊金山、巴黎，加上第一場 Code Summit。
      </TimeCard>
      <TimeCard when="2026" title="一年 10 場" highlight>
        World's Fair 約 7,500 人。這次的演講出自 Code Summit。
      </TimeCard>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 790,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 28,
      }}
    >
      <Stat value="16 場" label="研討會，遍及 4 大洲" />
      <Stat value="1,500+" label="場演講錄影，免費放在 YouTube" />
      <Stat value="100 萬+" label="訂閱（官網數字）" />
    </div>
    <Source>資料來源：頻道說明取自 YouTube @aiDotEngineer；年份與數字取自 ai.engineer/about（2026-12-14 查閱）</Source>
    <Footer />
  </div>
);

// ── 04 這場演講 ─────────────────────────────────────────

const Talk: Page = () => (
  <div style={fill}>
    <Header
      eyebrow="這次挑的演講 · All Code Is Slop (Except Mine) · AI Engineer Code Summit 2026"
      title="AI 寫得比人看得快，要怎麼信任它？"
    />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 270, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.06em' }}>這場演講在說什麼</div>
      <div style={{ fontSize: 30, lineHeight: 1.5 }}>
        AI 寫程式已經比人看得快。要信任它，<b>不能靠人多看幾眼，要靠專案環境自動把關。</b>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 400,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 22,
      }}
    >
      <Concept n="1" title="信任來自環境">
        不是盲目相信 AI，而是投資它的工作環境，讓它預設就做對。
      </Concept>
      <Concept n="2" title="程式碼是 AI 最大的輸入">
        專案裡的權宜寫法，會被 AI 當成慣例一直複製。
      </Concept>
      <Concept n="3" title="每糾正一次，就變成自動檢查">
        用 lint 或架構把問題整類消滅，而不是在規則檔多寫一行。
      </Concept>
      <Concept n="4" title="先打基礎，再談自動化">
        把壞流程自動化，只會更快產出爛程式。先從一條 lint 規則開始。
      </Concept>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 690,
        borderLeft: '6px solid var(--osd-accent)',
        paddingLeft: 32,
        fontSize: 27,
        lineHeight: 1.6,
      }}
    >
      <b>講者 Lauren Tan：</b>待過 Netflix 和 Meta 的 React 團隊，React Compiler 核心成員，現在在 SpaceXSI 開發 Grok Bot。
      <br />
      她一個月上線 3,000 個 PR，團隊的 PR 被退回比例只有約 0.5%。
    </div>
    <Source>資料來源：ai.engineer/speakers/lauren-tan、演講逐字稿</Source>
    <Footer />
  </div>
);

// ── 05 倒三角驗證圖 ──────────────────────────────────────

// 自製倒三角：寬 860、高 470，尖端朝下
// 倒三角各層顏色
const L1 = '#1f5c4a';
const L2 = '#2f7d68';
const L3 = '#4479ad';
const L4 = '#9b87c0';
const L5 = '#b07a8c';

const PW = 860;
const PH = 470;
const halfAt = (y: number) => (PW / 2) * (1 - y / PH);

const Band = ({
  y0,
  y1,
  fill: bandFill,
  label,
  sub,
  labelY,
}: {
  y0: number;
  y1: number;
  fill: string;
  label: string;
  sub?: string;
  labelY: number;
}) => {
  const c = PW / 2;
  const top = y0 === 0 ? 0 : y0 + 5;
  const bottom = y1 === PH ? PH : y1 - 5;
  const points = `${c - halfAt(top)},${top} ${c + halfAt(top)},${top} ${c + halfAt(bottom)},${bottom} ${c - halfAt(bottom)},${bottom}`;
  return (
    <g>
      <polygon points={points} fill={bandFill} />
      <text x={c} y={labelY} textAnchor="middle" fontSize={30} fontWeight={800} fill="#ffffff" fontFamily="Microsoft JhengHei, PingFang TC, sans-serif">
        {label}
      </text>
      {sub && (
        <text x={c} y={labelY + 32} textAnchor="middle" fontSize={20} fill="rgba(255,255,255,0.85)" fontFamily="Microsoft JhengHei, PingFang TC, sans-serif">
          {sub}
        </text>
      )}
    </g>
  );
};

// 五層防線圖：左側成本箭頭＋分層色塊
const PyramidFigure = ({ children }: { children: ReactNode }) => (
  <>
      <div
        style={{
          position: 'absolute',
          left: PAD - 10,
          top: 300,
          height: PH,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 700, color: muted }}>成本低</div>
        <div style={{ flex: 1, width: 4, background: '#1a1a1a', position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              bottom: -4,
              left: -10,
              width: 0,
              height: 0,
              borderLeft: '12px solid transparent',
              borderRight: '12px solid transparent',
              borderTop: '18px solid #1a1a1a',
            }}
          />
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: muted, marginTop: 8 }}>成本高</div>
      </div>
      <svg
        width={PW + 8}
        height={PH + 8}
        viewBox={`-4 -4 ${PW + 8} ${PH + 8}`}
        style={{ position: 'absolute', left: 196, top: 296 }}
      >
        {children}
      </svg>
  </>
);

const Pyramid: Page = () => (
  <div style={fill}>
    <Header eyebrow="演講的核心 · 五層防線" title="讓 AI 值得信任的五層防線：成本由低到高，優先投入上層" />
    <PyramidFigure>
      <Band y0={0} y1={100} fill={L1} label="程式碼本身" sub="API 設計、架構、重構" labelY={46} />
      <Band y0={100} y1={195} fill={L2} label="靜態分析" sub="lint、型別、編譯器、測試、CI" labelY={142} />
      <Band y0={195} y1={280} fill={L3} label="驗證" sub="執行時驗證、形式驗證" labelY={233} />
      <Band y0={280} y1={355} fill={L4} label="文字規則" sub="AGENTS.md、skills" labelY={312} />
      <Band y0={355} y1={PH} fill={L5} label="人工審查" labelY={398} />
    </PyramidFigure>
    <Col left={1100} width={700} gap={14}>
      <div style={{ fontSize: 22, color: muted }}>
        <span style={{ display: 'inline-block', width: 18, height: 18, background: `linear-gradient(90deg, ${L1} 50%, ${L2} 50%)`, borderRadius: 4, marginRight: 10, verticalAlign: -2 }} />
        上兩層是確定性的：寫錯一定會被擋
      </div>
      <LayerRow n="1" name="程式碼本身" color={L1}>好的 API 和架構，讓 AI 寫不出錯的依賴。</LayerRow>
      <LayerRow n="2" name="靜態分析" color={L2}>錯誤訊息直接告訴 AI 去修根本原因。</LayerRow>
      <LayerRow n="3" name="驗證" color={L3}>實際跑起來檢查，確認 AI 真的理解需求。</LayerRow>
      <LayerRow n="4" name="文字規則" color={L4}>
        只放需要判斷的事，因為沒有強制力。
      </LayerRow>
      <LayerRow n="5" name="人工審查" color={L5}>
        最花成本，放在最後一關。
      </LayerRow>
    </Col>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 810,
        background: 'var(--osd-text)',
        color: '#fff',
        borderRadius: 'var(--osd-radius)',
        padding: '18px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      <div style={{ fontSize: 31, lineHeight: 1.5 }}>
        每次糾正 AI 時，想想怎麼把它變成一條<Hi>確定性的檢查</Hi>，而不是在 rules 或 AGENTS.md 多加一行。
      </div>
      <div style={{ fontSize: 19, color: '#a8a8a8' }}>
        — Lauren Tan〈All Code Is Slop (Except Mine)〉，AI Engineer Code Summit 2026
      </div>
    </div>
    <Footer />
  </div>
);

// ── 06 套用到 IIPS：五層防線的最小可行版本 ──────────────

const Mvp: Page = () => (
  <div style={fill}>
    <Header eyebrow="導入策略 · IIPS 前端" title="以最小可行版本，將五層防線落地到 IIPS 前端" />
    <PyramidFigure>
      <Band y0={0} y1={100} fill={L1} label="程式碼本身" sub="共用資安函式" labelY={46} />
      <Band y0={100} y1={195} fill={L2} label="靜態分析" sub="secretlint、ESLint、資安測試" labelY={142} />
      <Band y0={195} y1={280} fill={L3} label="驗證" sub="映像檔安全標頭檢查" labelY={233} />
      <Band y0={280} y1={355} fill={L4} label="文字規則" sub="ASVS 資安規則" labelY={312} />
      <Band y0={355} y1={PH} fill={L5} label="人工審查" labelY={398} />
    </PyramidFigure>
    <Col left={1100} width={700} gap={14}>
      <div style={{ fontSize: 22, color: muted }}>IIPS 前端每一層的做法</div>
      <LayerRow n="1" name="程式碼本身" color={L1}>開網址、上傳、匯出 Excel 等，做成共用函式。</LayerRow>
      <LayerRow n="2" name="靜態分析" color={L2}>commit 擋金鑰與危險寫法，建置跑資安測試。</LayerRow>
      <LayerRow n="3" name="驗證" color={L3}>部署前啟動映像檔，確認安全標頭有送出。</LayerRow>
      <LayerRow n="4" name="文字規則" color={L4}>
        以 ASVS 寫成規則，AI 開發時自動讀取。
      </LayerRow>
      <LayerRow n="5" name="人工審查" color={L5}>
        AI Code Review 找問題，略過須人工確認。
      </LayerRow>
    </Col>
    <Banner top={810}>
      講者建議先改善程式碼、從一條 lint 規則開始，所以每一層都<Hi>先做最小可行版本</Hi>，再逐步補強。
    </Banner>
    <Footer />
  </div>
);

// ── 07 規則從哪來：OWASP ASVS ─────────────────────────────

const Asvs: Page = () => (
  <div style={fill}>
    <Header eyebrow="規則依據 · 第 4 層 文字規則" title="以 OWASP ASVS 5.0 L2 作為 AI 資安規則的依據" />
    <Col width={1000} gap={24}>
      <Point lead="什麼是 OWASP">國際非營利的資安組織，免費公開資安標準與工具，最有名的是 OWASP Top 10。</Point>
      <Point lead="什麼是 ASVS">Application Security Verification Standard，OWASP 的應用程式資安驗證標準，每條要求都有編號和等級，可以拿來稽核。</Point>
      <Point lead="為什麼選 L2">IIPS 要登入，又處理門號、IP 等資料；L1 只是最低門檻，所以以 5.0 版的 L2 為目標。</Point>
      <Point lead="AI 自動讀取">Claude Code 和 Copilot 開專案時都會讀到同一份規則，從規劃階段就照著做。</Point>
      <div
        style={{
          border: '2px solid var(--osd-text)',
          borderRadius: 14,
          padding: '18px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 22, color: muted }}>規則檔裡實際的兩條（每條都標條號，標不出依據的就不加）</div>
        <div style={{ fontSize: 26 }}>
          不使用 v-html、innerHTML 等寫法 <span style={{ fontFamily: mono, color: 'var(--osd-accent)', fontSize: 22 }}>〔ASVS 1.2.1、3.2.2（L1）〕</span>
        </div>
        <div style={{ fontSize: 26 }}>
          route.query 的值不直接拿來導頁 <span style={{ fontFamily: mono, color: 'var(--osd-accent)', fontSize: 22 }}>〔ASVS 3.7.2（L2）〕</span>
        </div>
      </div>
    </Col>
    <FilePanel>
      <FileRef dir=".github/instructions/" name="frontend-security.instructions.md" desc="資安規則本體，每條都標 ASVS 條號" />
      <FileRef name="CLAUDE.md" desc="Claude Code 的入口，開專案自動載入規則" />
      <FileRef dir=".github/" name="copilot-instructions.md" desc="Copilot 的入口，指向同一份規則" />
      <FileRef dir="docs/security/" name="前端資安基準與對照.md" desc="逐條對照 ASVS 原文與目前狀況" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 08 第 1 層：程式碼本身 ───────────────────────────────

const Layer1: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 1 層 · 程式碼本身" title="共用資安函式：讓安全寫法成為預設" />
    <Col width={1000} gap={24}>
      <Point lead="為什麼">AI 會模仿專案裡現成的寫法，所以要讓安全的寫法本身就在專案裡。</Point>
      <Point lead="效果">要開網址、上傳檔案、匯出 Excel 時，直接呼叫函式就是安全的寫法，不用每次自己判斷。</Point>
      <CodeBox label="例：開外部網址">
        <Bad>✗ window.open(url)</Bad>
        <Dim>{'    // javascript: 開頭的網址也會被執行'}</Dim>
        <Good>✓ safeOpenExternalUrl(url)</Good>
        <Dim>{'    // 只允許 http/https，並自動加上 noopener'}</Dim>
      </CodeBox>
    </Col>
    <FilePanel title="要做的事 → 呼叫哪個函式">
      <FuncRef task="開外部網址" func="safeOpenExternalUrl" file="src/utils/security.ts" />
      <FuncRef task="上傳檔案檢查" func="validateUploadFile" file="src/utils/fileUploadSecurity.ts" />
      <FuncRef task="匯出 Excel 防公式注入" func="sanitizeSpreadsheetRows" file="src/utils/spreadsheetSecurity.ts" />
      <FuncRef task="遮蔽信箱、門號" func="maskEmail、maskPhone" file="src/utils/maskSensitive.ts" />
      <FuncRef task="輸出錯誤" func="logDevError" file="src/utils/logger.ts" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 09 第 2 層：靜態分析 ─────────────────────────────────

const Layer2: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 2 層 · 靜態分析" title="靜態分析閘道：違規程式在 commit 與建置時即被攔截" />
    <Col width={1000} gap={22}>
      <Point lead="commit 時">secretlint 擋金鑰和密碼；ESLint 擋 v-html、eval 這類容易造成 XSS 的寫法。</Point>
      <Point lead="建置時">先跑 60 項資安測試，建好後再檢查產物裡沒有 <Nb>source map</Nb>、.env 和金鑰。</Point>
      <Point lead="共用">規則已抽成共用套件 <Nb>@fet/frontend-security</Nb>，其他專案可以直接導入。</Point>
      <CodeBox label="例：AI 寫了 v-html，commit 直接失敗">
        <Dim>$ git commit -m "新增公告內容"</Dim>
        <Bad>error  'v-html' directive can lead to XSS attack</Bad>
        <Dim>{'       vue/no-v-html'}</Dim>
        <Bad>✖ 1 problem → commit 被擋下</Bad>
      </CodeBox>
    </Col>
    <FilePanel>
      <FileRef dir=".husky/" name="pre-commit" desc="commit 時觸發 secretlint 與 ESLint" />
      <FileRef name="eslint.config.mjs" desc="ESLint 資安規則，違規一律算錯誤" />
      <FileRef dir="packages/" name="frontend-security/" desc="共用資安套件：ESLint、secretlint、產物檢查" />
      <FileRef name="package.json" desc="build:* 建置前後都會跑檢查" />
      <Demo>示範：加一行 v-html 再 commit</Demo>
    </FilePanel>
    <Footer />
  </div>
);

// ── 10 第 3 層：驗證 ────────────────────────────────────

const Layer3: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 3 層 · 驗證" title="執行時驗證：部署前確認安全標頭實際生效" />
    <Col width={1000} gap={22}>
      <Point lead="為什麼">設定檔寫對，不代表網站真的有送出安全標頭，要跑起來才知道。</Point>
      <Point lead="怎麼做">develop 建好映像檔後，先在建置機器上啟動，再發請求逐項檢查。</Point>
      <Point lead="檢查什麼">CSP、HSTS 等安全標頭有沒有送出，.env 這類內部檔案有沒有被擋住。</Point>
      <CodeBox label="例：Pipeline 上的檢查結果">
        <Good>PASS: 映像檔資安檢查通過</Good>
        <Dim>── 沒通過時 ──</Dim>
        <Bad>映像檔資安檢查未通過：</Bad>
        <Bad>{'  - CSP 缺少 frame-ancestors（ASVS 3.4.6）'}</Bad>
        <Dim>{'  → Pipeline 停下，不會部署'}</Dim>
      </CodeBox>
    </Col>
    <FilePanel>
      <FileRef dir="scripts/" name="check-image-security.mjs" desc="對執行中的映像檔發請求，逐項檢查" />
      <FileRef dir="pipelines/" name="build-with-gmap.yml" desc="verifyImage：develop 建置時執行檢查" />
      <FileRef name="nginx.conf" desc="安全標頭的設定來源" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 11 第 4、5 層：AI 審查與人工把關 ─────────────────────

const Layer45: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 4、5 層 · AI 審查與人工把關" title="AI Code Review：AI 負責發現問題，程式與人負責決策" />
    <Col width={1000} gap={22}>
      <Point lead="AI Code Review Agent">推送 develop 或 release 時，公司的 AOAI 依同一份 ASVS 規則審查這次的修改。</Point>
      <Point lead="AI 只給意見">AI 回報每個問題的嚴重度和信心分數，擋不擋由程式依固定規則決定。</Point>
      <div style={{ background: panel, borderRadius: 16, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 22, color: muted }}>判斷規則（只採用信心 80 分以上的問題）</div>
        <DecideRow when="release 有高嚴重度問題" result="擋下部署" tone="#c0392b" />
        <DecideRow when="develop 有問題" result="只提出警告" tone="#b9770e" />
        <DecideRow when="AOAI 連不上，審查沒完成" result="不擋，請人確認" tone={muted} />
        <DecideRow when="確定是誤判，手動勾選略過" result="放行，記錄是誰" tone={muted} />
      </div>
    </Col>
    <FilePanel>
      <FileRef dir="scripts/ai-review/" name="lib.mjs" desc="讀取規則檔、判斷是否阻擋" />
      <FileRef dir="pipelines/" name="ai-review.yml" desc="先在建置機器檢查，再到公司 K8S 呼叫 AOAI" />
      <FileRef name="azure-pipelines.yml" desc="手動略過阻擋的開關" />
      <Demo>示範：Pipeline 上的 AI Code Review 報告</Demo>
    </FilePanel>
    <Footer />
  </div>
);

// ── 12 學到的事與下一步 ──────────────────────────────────

const Takeaways: Page = () => (
  <div style={fill}>
    <Header eyebrow="總結" title="成果與下一步：持續將文字規則轉為自動檢查" />
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 270,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 64,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.08em' }}>學到的事</div>
        <Bullet size={30}>文字規則只是開始，能自動檢查的，就往上推成工具。</Bullet>
        <Bullet size={30}>只驗映像檔不夠，部署後的實際設定也要驗。</Bullet>
        <Bullet size={30}>AI 可以幫忙找問題，但決定權要留給程式和人。</Bullet>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.08em' }}>下一步</div>
        <Bullet size={30}>錯誤輸出改由 ESLint 強制檢查。</Bullet>
        <Bullet size={30}>部署設定也納入 CI 檢查。</Bullet>
        <Bullet size={30}>動到敏感檔案時，要求人工確認。</Bullet>
        <Bullet size={30}>共用資安套件推廣到其他前端專案。</Bullet>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 810,
        textAlign: 'center',
        fontSize: 44,
        fontWeight: 800,
        lineHeight: 1.4,
      }}
    >
      每糾正 AI 一次，就<span style={{ color: 'var(--osd-accent)' }}>多一條自動檢查</span>。
    </div>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: '讓 AI 寫的程式，一開始就符合資安規範',
  createdAt: '2026-12-14T07:06:10.225Z',
};

export default [
  Cover,
  Origin,
  Channel,
  Talk,
  Pyramid,
  Mvp,
  Asvs,
  Layer1,
  Layer2,
  Layer3,
  Layer45,
  Takeaways,
] satisfies Page[];

// 講稿：畫面上的句子可以直接念，這裡補開場、轉場和畫面上沒有的細節
export const notes: (string | undefined)[] = [
  `大家好，今天分享我怎麼在 IIPS 前端，讓 AI 寫的程式一開始就符合資安規範。
今天分三段：為什麼今年做前端資安、我在 AI Engineer 學到的五層防線，以及在 IIPS 怎麼一層層落地。`,
  `先講緣起。去年我的技術重心大多放在前端的架構調整和效能優化。
到了年底，Peter 在 IDTT 員工大會上一直強調公司的資安，所以今年上半年，我開始針對前端資安做調整。
下半年開始把這些做法整合進開發流程，右邊是幾個關鍵時間點。
這時候遇到一個問題：大家越來越常用 AI 寫程式，AI 寫得很快，要怎麼讓它寫出來的東西也符合資安規範？我是在 YouTube 的 AI Engineer 頻道找到方向的。`,
  `我學習的來源是 YouTube 上的 AI Engineer 頻道。一句話介紹：（念上面兩行）
這個研討會成長得很快：（念四張卡片）
現在累積 1,500 場以上的演講錄影，都免費放在 YouTube。講者大多是第一線用 AI 做產品的工程師，內容很實務，這是我選它當學習來源的原因。`,
  `我挑的演講是〈All Code Is Slop (Except Mine)〉，slop 指的是 AI 大量產出、品質粗糙的程式。她要回答的問題就是標題這句：AI 寫得比人看得快，要怎麼信任它？
這場演講在說什麼：（念中間那句）她分享了四個概念。（念四張卡片）
第二點她舉了一個例子：之前在 Cursor，AI 很愛用 setTimeout 這類計時器打補丁，還寫註解替自己找理由，結果計時器擴散到整個專案，效能變差。
最後介紹講者。（念下面講者介紹）她用這套做法，速度很快，品質也沒有掉。
而要決定時間該先花在哪裡，她把把關機制分成五層。`,
  `這是她的五層防線。左邊的箭頭是成本，越往下越貴。上面兩層是確定性的，寫錯就一定會被擋；越往下越需要判斷。（念右邊五層）
所以她的團隊後來禁止了 99% 的註解，改用 lint 規則，錯誤訊息直接告訴 AI 去修根本原因。
（念下面的原則）`,
  `接下來是把同一張圖套用到 IIPS 前端。左邊每一層寫的是 IIPS 實際用的工具，右邊是每一層的做法。（念右邊五列）
講者建議先改善程式碼、從一條 lint 規則開始，所以我每一層都先做最小可行版本，再逐步補強。接下來逐層說明。`,
  `先講規則從哪來，因為後面每一層擋的東西，都來自這份規則。（念四點）
下面是規則檔裡實際的兩條，每條後面都有 ASVS 條號。右邊是對應的檔案。`,
  `第一層：程式碼本身。（念兩點）
下面是一個例子：如果 AI 直接用 window.open，網址是 javascript: 開頭也會被執行。改呼叫 safeOpenExternalUrl，就只允許 http 和 https。右邊是其他共用函式。`,
  `第二層：靜態分析。（念三點）
這一層是確定性的：不管是人還是 AI 寫的，違規就不能 commit。下面是實際被擋下來時看到的訊息，等一下可以現場示範。`,
  `第三層：驗證。（念三點）
因為 dev 和 stage 網站已經關閉，沒辦法在部署後的網站上檢查，所以改成部署前先把映像檔跑起來驗證。下面是 Pipeline 上會看到的結果。`,
  `第四、五層：AI 審查和人工把關。（念兩點）
下面是判斷規則。重點是 AI 只負責找問題，要不要擋由程式決定；AI 連不上時也不會卡住部署，而是請人確認。略過阻擋一定要有人手動勾選，系統會記錄是誰。`,
  `最後總結。（念左右兩欄）
最大的收穫是：規則寫成文字只是開始，真正可靠的是把它變成機器會擋的檢查。謝謝大家。`,
];
