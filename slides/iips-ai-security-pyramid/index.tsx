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
const FilePanel = ({ title = '專案裡的檔案', top = 270, children }: { title?: string; top?: number; children: ReactNode }) => (
  <div
    style={{
      position: 'absolute',
      left: 1200,
      right: PAD,
      top,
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

// 時間軸上的一個節點：上面是時間，軸上是圓點，下面是事件
const Milestone = ({
  when,
  title,
  highlight = false,
  children,
}: {
  when: string;
  title: string;
  highlight?: boolean;
  children: ReactNode;
}) => {
  const color = highlight ? 'var(--osd-accent)' : muted;
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 50, fontSize: 28, fontWeight: 800, color }}>{when}</div>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          background: highlight ? 'var(--osd-accent)' : '#fff',
          border: `5px solid ${highlight ? 'var(--osd-accent)' : faint}`,
          boxSizing: 'border-box',
          position: 'relative',
          zIndex: 1,
        }}
      />
      <div style={{ marginTop: 26, fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>{title}</div>
      <div style={{ marginTop: 12, fontSize: 24, lineHeight: 1.6, color: '#333' }}>{children}</div>
    </div>
  );
};

const Origin: Page = () => (
  <div style={fill}>
    <Header eyebrow="緣起" title="從前端效能，轉向前端資安" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 290 }}>
      {/* 軸線：從第一個點延伸到最右邊，尾端是箭頭 */}
      <div style={{ position: 'absolute', left: 14, right: 0, top: 64, height: 4, background: faint }} />
      <div
        style={{
          position: 'absolute',
          right: -4,
          top: 56,
          width: 0,
          height: 0,
          borderTop: '10px solid transparent',
          borderBottom: '10px solid transparent',
          borderLeft: `16px solid ${faint}`,
        }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>
        <Milestone when="2025 年" title="架構調整與效能優化">
          技術重心放在前端架構調整，以及頁面效能優化。
        </Milestone>
        <Milestone when="2025 年底" title="IDTT 員工大會" highlight>
          Peter 一再強調公司的資安，資安成為優先事項。
        </Milestone>
        <Milestone when="2026 上半年" title="前端資安調整">
          開始針對前端的資安做法逐項調整。
        </Milestone>
        <Milestone when="2026 下半年" title="整合進開發流程" highlight>
          <Nb>11/11　AI 資安規則上線</Nb>
          <br />
          <Nb>11/30　AI Code Review</Nb>
          <br />
          <Nb>12/06　ESLint 資安閘道</Nb>
          <br />
          <Nb>12/09　規則標上 ASVS 條號</Nb>
        </Milestone>
      </div>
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

// ASVS 等級：一個等級一句話
const Level = ({ level, name, highlight = false, children }: { level: string; name: string; highlight?: boolean; children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '90px 170px 1fr',
      alignItems: 'baseline',
      gap: 16,
      padding: '18px 26px',
      borderRadius: 14,
      background: highlight ? pinkSoft : panel,
    }}
  >
    <span style={{ fontSize: 40, fontWeight: 900, color: highlight ? 'var(--osd-accent)' : 'var(--osd-text)' }}>{level}</span>
    <span style={{ fontSize: 30, fontWeight: 800 }}>{name}</span>
    <span style={{ fontSize: 27, lineHeight: 1.45 }}>{children}</span>
  </div>
);

const Asvs: Page = () => (
  <div style={fill}>
    <Header eyebrow="規則依據 · 第 4 層 文字規則" title="以 OWASP ASVS 和 Vue 官方文件作為 AI 資安規則的依據" />
    <Col width={980} gap={18}>
      <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.06em' }}>依據一 · OWASP ASVS 5.0</div>
      <div style={{ fontSize: 28, lineHeight: 1.5 }}>
        <b>ASVS</b> 是 OWASP 的資安檢查清單，<b>只有三級，一級包含一級</b>：
      </div>
      <Level level="L1" name="基本款">每個網站都該做到，擋最常見的攻擊</Level>
      <Level level="L2" name="標準款" highlight>
        防護更完整，<b>官方建議多數系統以此為目標</b>
      </Level>
      <Level level="L3" name="最高級">銀行這類最高風險的系統才需要</Level>
      <div style={{ marginTop: 14 }}>
        <Point lead="為什麼選 L1＋L2">IIPS 要登入、有門號和 IP，但不到銀行等級。</Point>
      </div>
    </Col>
    <div style={{ position: 'absolute', left: 1140, right: PAD, top: 270, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ background: panel, borderRadius: 'var(--osd-radius)', padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.06em' }}>依據二 · Vue 官方文件</div>
      <div style={{ fontSize: 28, lineHeight: 1.6 }}>
        IIPS 用 Vue 開發，所以規則也納入 Vue 官方〈Security〉頁指出的不安全寫法，例如 <b><Nb>v-html</Nb></b>。
      </div>
      </div>
      <div style={{ border: `2px solid ${faint}`, borderRadius: 'var(--osd-radius)', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>寫在專案的哪裡</div>
        <FileRef dir=".github/instructions/" name="frontend-security.instructions.md" desc="規則本體：每條後面標 ASVS 條號，Vue 指南在第 6 節" />
        <FileRef dir=".github/" name="copilot-instructions.md" desc="Copilot 的入口，開專案時自動載入上面的規則" />
        <FileRef dir="docs/security/" name="前端資安基準與對照.md" desc="逐條對照 ASVS、Vue 官方原文與目前狀況" />
      </div>
    </div>
    <Source>來源：OWASP ASVS 5.0.0〈What is the ASVS〉；Vue 官方文件 vuejs.org/guide/best-practices/security</Source>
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
      <FileRef name="package.json" desc="build:* 建置前後都會跑檢查" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 10 第 3 層：驗證 ────────────────────────────────────

// 流程圖的一步
const FlowStep = ({ n, title, sub, last = false }: { n: string; title: string; sub: string; last?: boolean }) => (
  <div
    style={{
      flex: 1,
      background: last ? pinkSoft : panel,
      borderRadius: 14,
      padding: '16px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 800, color: last ? 'var(--osd-accent)' : 'var(--osd-text)' }}>
      <span style={{ color: 'var(--osd-accent)' }}>{n}</span> {title}
    </div>
    <div style={{ fontSize: 21, lineHeight: 1.45, color: '#444' }}>{sub}</div>
  </div>
);
const FlowArrow = () => <div style={{ alignSelf: 'center', fontSize: 30, color: faint, fontWeight: 900 }}>→</div>;

const Layer3: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 3 層 · 驗證" title="部署前，Azure 先打開網站檢查安全設定" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 14 }}>
      <FlowStep n="1" title="推上 develop" sub="Azure Pipeline 開始跑" />
      <FlowArrow />
      <FlowStep n="2" title="打包網站" sub="準備好要部署的那一版" />
      <FlowArrow />
      <FlowStep n="3" title="打開網站檢查" sub="確認安全設定真的有生效" />
      <FlowArrow />
      <FlowStep n="4" title="通過才部署" sub="沒通過就停下，不會部署" last />
    </div>
    <Col top={440} width={1000} gap={18}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>檢查哪些（舉例）</div>
      <Bullet size={28}>
        <b>CSP 有設好</b>：防 XSS，網頁只能執行我們自己的程式
      </Bullet>
      <Bullet size={28}>
        <b>只能用 HTTPS</b>：防連線被竊聽，例如公共 Wi-Fi
      </Bullet>
      <Bullet size={28}>
        <b>內部檔案讀不到</b>：防設定和原始碼外洩，例如 .env、.git
      </Bullet>
      <div style={{ marginTop: 8 }}>
        <CodeBox label="例：Pipeline 上看到的結果">
          <Good>PASS: 映像檔資安檢查通過</Good>
          <Dim>── 沒通過時 ──</Dim>
          <Bad>{'  - CSP 缺少 frame-ancestors（ASVS 3.4.6）'}</Bad>
          <Dim>{'  → Pipeline 停下，不會部署'}</Dim>
        </CodeBox>
      </div>
    </Col>
    <FilePanel top={440}>
      <FileRef dir="scripts/" name="check-image-security.mjs" desc="打開網站後，逐項檢查的程式" />
      <FileRef dir="pipelines/" name="build-with-gmap.yml" desc="在 Azure Pipeline 裡呼叫上面的檢查" />
      <FileRef name="nginx.conf" desc="安全設定寫在這裡" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 11 第 4、5 層：AI 審查與人工把關 ─────────────────────

const Layer45: Page = () => (
  <div style={fill}>
    <Header eyebrow="第 4、5 層 · AI 審查與人工把關" title="AI 幫忙找問題，擋不擋由規則和人決定" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 14 }}>
      <FlowStep n="1" title="推上 develop、release" sub="Azure Pipeline 開始跑" />
      <FlowArrow />
      <FlowStep n="2" title="AI 檢查這次的修改" sub="公司的 AI（AOAI）照同一份資安規則看" />
      <FlowArrow />
      <FlowStep n="3" title="列出問題" sub="每個問題標上嚴重程度和把握度" />
      <FlowArrow />
      <FlowStep n="4" title="照規則決定" sub="擋下部署，或只提醒" last />
    </div>
    <Col top={440} width={1000} gap={22}>
      <div style={{ background: panel, borderRadius: 16, padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontSize: 26, fontWeight: 800 }}>怎麼決定</div>
        <DecideRow when="要上 stage 的版本（release）有嚴重問題" result="擋下，不部署" tone="#c0392b" />
        <DecideRow when="開發中的版本（develop）有問題" result="只提醒，不擋" tone="#b9770e" />
        <DecideRow when="AI 連不上，沒檢查完" result="不擋，請人看" tone={muted} />
        <DecideRow when="人確認是 AI 看錯，手動放行" result="放行，記下是誰" tone={muted} />
        <div style={{ borderTop: `2px solid ${faint}`, paddingTop: 12, fontSize: 23, lineHeight: 1.5 }}>
          <b>嚴重問題</b>：可被利用的資安漏洞（金鑰或登入權杖外洩、XSS、導向惡意網站），或確定會讓功能壞掉的修改
        </div>
        <div style={{ fontSize: 22, color: muted }}>AI 沒把握的問題（80 分以下）不會列出來</div>
      </div>
    </Col>
    <FilePanel top={440}>
      <FileRef dir="scripts/ai-review/" name="lib.mjs" desc="讀規則檔、決定要不要擋" />
      <FileRef dir="pipelines/" name="ai-review.yml" desc="在 Azure Pipeline 裡呼叫公司的 AI" />
      <FileRef name="azure-pipelines.yml" desc="手動放行的開關" />
    </FilePanel>
    <Footer />
  </div>
);

// ── 12 總結：對專案的好處 ─────────────────────────────

const Benefit = ({ word, children }: { word: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{ fontSize: 40, fontWeight: 900, color: 'var(--osd-accent)', lineHeight: 1.25 }}>{word}</span>
    <span style={{ fontSize: 27, lineHeight: 1.45 }}>{children}</span>
  </div>
);

const SummaryHead = ({ children }: { children: ReactNode }) => (
  <div style={{ fontSize: 28, fontWeight: 800, color: muted, letterSpacing: '0.06em', marginBottom: 4 }}>{children}</div>
);

const Takeaways: Page = () => (
  <div style={fill}>
    <Header eyebrow="總結" title="資安從「靠人記得」，變成「自動把關」" />
    <div style={{ position: 'absolute', left: PAD, top: 280, width: 900, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <SummaryHead>IIPS 前端做了什麼</SummaryHead>
      <LayerRow n="1" name="程式碼本身" color={L1}>安全寫法做成共用函式</LayerRow>
      <LayerRow n="2" name="靜態分析" color={L2}>commit、建置時自動擋下</LayerRow>
      <LayerRow n="3" name="驗證" color={L3}>部署前檢查安全標頭</LayerRow>
      <LayerRow n="4" name="文字規則" color={L4}>依 ASVS 和 Vue 官方文件寫成規則</LayerRow>
      <LayerRow n="5" name="人工審查" color={L5}>AI 找問題，人做決定</LayerRow>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 1110,
        right: PAD,
        top: 280,
        background: pinkSoft,
        borderRadius: 'var(--osd-radius)',
        padding: '28px 36px',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <SummaryHead>對 IIPS 的好處</SummaryHead>
      <Benefit word="寫錯就擋">違規寫法在 commit、建置、部署前自動攔下</Benefit>
      <Benefit word="有依據">每條規則都對到 ASVS 條號</Benefit>
      <Benefit word="標準一致">AI 產出與人工撰寫的程式碼，適用同一套檢查</Benefit>
    </div>
    <Banner top={810}>
      <div style={{ textAlign: 'center' }}>
        每糾正 AI 一次，就<Hi>多一條自動檢查</Hi>。
      </div>
    </Banner>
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
  `先講規則從哪來，因為後面每一層擋的東西，都來自這份規則。規則有兩個依據。
第一個是 OWASP 的 ASVS，大家可以把它想成一份資安檢查清單，大約 350 條，每條都標上等級。
等級只有三級，而且一級包含一級，做到 L2 就代表 L1 也做完了。（念三個等級）
（念「為什麼選 L1＋L2」）所以我們以 L2 為目標。L3 有幾條成本低的，例如匯出 Excel 防公式注入、門號遮蔽，我們也做了。
第二個依據是 Vue 官方文件。因為 IIPS 是用 Vue 寫的，Vue 官方的 Security 頁有列出哪些寫法不安全，例如 v-html，我們也一起納入規則。
右邊下面是這些依據放在專案的哪裡：規則本體是 frontend-security.instructions.md，每條後面都標 ASVS 條號，第 6 節對應 Vue 官方指南；copilot-instructions.md 是 Copilot 的入口，開專案時會自動載入；完整的逐條對照放在 docs/security 的對照文件。`,
  `第一層：程式碼本身。（念兩點）
下面是一個例子：如果 AI 直接用 window.open，網址是 javascript: 開頭也會被執行。改呼叫 safeOpenExternalUrl，就只允許 http 和 https。右邊是其他共用函式。`,
  `第二層：靜態分析。（念兩點）
這一層是確定性的：不管是人還是 AI 寫的，違規就不能 commit。下面是實際被擋下來時看到的訊息。`,
  `第三層：驗證。一句話：部署前，Azure 會先把網站打開，確認安全設定真的有生效，才放行部署。
為什麼要這樣做？因為設定檔寫對，不代表網站打開後真的有效，要實際連進去看才知道。
（逐格念上面的流程）這一步只有推上 develop 時會執行。dev 和 stage 網站已經關閉，沒辦法部署後再去網站上檢查，所以改成部署前先檢查。
（念「檢查哪些」）CSP 防的是 XSS，就是壞人把惡意程式塞進網頁；它也能防止別的網站把我們的頁面嵌進去騙人點擊。第三點的 .env 是放環境設定的檔案，.git 是程式碼的版本紀錄，這些都不該讓外面的人從網址下載到。第二點補充一下，畫面上的「只能用 HTTPS」，技術名稱叫 HSTS，就是告訴瀏覽器以後只能用加密的連線來開這個網站。
下面是 Pipeline 上會看到的結果，沒通過就會停下來，不會部署。`,
  `第四、五層：AI 審查和人工把關。一句話：AI 幫忙找問題，但擋不擋不是 AI 說了算，而是照固定的規則，必要時由人決定。
（逐格念上面的流程）這裡的 AI 是公司內部的 AOAI，它看的規則就是前面第 7 頁那份。
（念「怎麼決定」）release 是要上 stage 的版本，所以有嚴重問題就擋；develop 還在開發，只提醒不擋。
嚴重問題的定義寫在給 AI 的指示裡，分兩類：一是可以被實際利用的資安漏洞，像金鑰外洩、XSS、把使用者導到惡意網站；二是確定會讓功能壞掉的修改，例如一定會出錯的程式。比較輕的，例如錯誤訊息透露太多內部資訊，列為中等，只提醒不擋。
AI 連不上的時候也不會卡住部署，而是請人確認。如果人看過認為是 AI 看錯了，可以手動勾選放行，系統會記下是誰按的。
另外，AI 自己評分沒把握的問題不會列出來，避免一堆誤報。`,
  `最後總結，一句話：資安從靠人記得，變成自動把關。
左邊是 IIPS 前端這次做的事，對應講者的五層。（念左邊五層）
右邊是對 IIPS 的好處。（念右邊三點）第三點回應一開始的問題：AI 產出的程式碼越來越多，現在它和人寫的程式碼適用同一套檢查，品質標準不會因為誰寫的而不同。
最後一句話：（念下面橫幅）以後每次發現 AI 寫錯，就把它變成一條自動檢查，防線會越來越完整。謝謝大家。`,
];
