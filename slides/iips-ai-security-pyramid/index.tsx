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
const red = '#c0392b';
const amber = '#b9770e';
const green = '#2f7d68';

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
      <span>把 AOAI 接進 Pipeline：IIPS 的 AI Code Review Agent</span>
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

// 頁面上方的流程位置標示：整個流程分三段，每頁只亮自己那一段
type Stage = 'local' | 'review' | 'deploy';
const STAGES: { id: Stage; n: string; label: string }[] = [
  { id: 'local', n: '①', label: '本機開發' },
  { id: 'review', n: '②', label: 'Pipeline：AI 審查' },
  { id: 'deploy', n: '③', label: 'Pipeline：部署' },
];
const FlowTracker = ({ active, note }: { active?: Stage; note?: string }) => (
  <div
    style={{
      position: 'absolute',
      left: PAD,
      right: PAD,
      top: 30,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      fontSize: 22,
      whiteSpace: 'nowrap',
    }}
  >
    {STAGES.map((st, i) => {
      const on = st.id === active;
      return (
        <div key={st.id} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {i > 0 && <span style={{ color: faint, fontWeight: 900, fontSize: 26 }}>→</span>}
          <span
            style={{
              padding: '6px 20px',
              borderRadius: 999,
              border: `2px solid ${on ? 'var(--osd-accent)' : '#d6d6d6'}`,
              background: on ? 'var(--osd-accent)' : 'transparent',
              color: on ? '#fff' : '#9a9a9a',
              fontWeight: 800,
            }}
          >
            {st.n} {st.label}
          </span>
        </div>
      );
    })}
    {note && <span style={{ marginLeft: 'auto', color: muted, fontWeight: 700 }}>{note}</span>}
  </div>
);

// 可以直接念的重點：粗體開頭＋一句完整說明
const Point = ({ lead, children, size = 30 }: { lead: string; children: ReactNode; size?: number }) => (
  <div style={{ display: 'flex', gap: 18, fontSize: size, lineHeight: 1.55 }}>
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

// 程式碼／終端機範例框
const CodeBox = ({ label, children, size = 22 }: { label: string; children: ReactNode; size?: number }) => (
  <div
    style={{
      background: '#1f1f1f',
      color: '#e8e8e8',
      borderRadius: 14,
      padding: '18px 26px',
      fontFamily: mono,
      fontSize: size,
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

// 倒三角每一層：層名＋做法
const LayerRow = ({
  n,
  name,
  children,
  color = 'var(--osd-accent)',
  highlight = false,
  when,
  example,
}: {
  n: string;
  name: string;
  children: ReactNode;
  color?: string;
  highlight?: boolean;
  when?: string;
  example?: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '170px 1fr',
      gap: 20,
      alignItems: 'baseline',
      padding: highlight ? '12px 16px' : '0 0 14px',
      borderBottom: highlight ? 'none' : `2px solid ${panel}`,
      background: highlight ? pinkSoft : 'transparent',
      borderRadius: highlight ? 12 : 0,
      color: 'var(--osd-text)',
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 800 }}>
      <span style={{ color }}>{n}</span> {name}
      {when && <div style={{ fontSize: 19, fontWeight: 700, color: muted, marginTop: 2 }}>{when}</div>}
    </div>
    <div style={{ fontSize: 24, lineHeight: 1.5 }}>
      {children}
      {example && (
        <div style={{ fontFamily: mono, fontSize: 20, color: '#444', marginTop: 4 }}>例：{example}</div>
      )}
    </div>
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
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '1fr 520px',
      gap: 24,
      alignItems: 'baseline',
      fontSize: 27,
      lineHeight: 1.45,
      paddingBottom: 16,
      borderBottom: `2px solid ${panel}`,
    }}
  >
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
        技術分享 · AI 賦能
      </div>
      <h1 style={{ fontSize: 'var(--osd-size-hero)', fontWeight: 900, lineHeight: 1.25, margin: '36px 0 0' }}>
        把 AOAI 接進
        <br />
        Pipeline 做程式審查
      </h1>
      <p style={{ fontSize: 34, color: muted, margin: '40px 0 0', lineHeight: 1.5 }}>
        IIPS 前端的 AI Code Review Agent
        <br />
        涵蓋開發 → 測試 → 部署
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
      <Agenda n="01">為什麼需要 AI 審查</Agenda>
      <Agenda n="02">五層防線：AI 審查放在哪</Agenda>
      <Agenda n="03">照流程走一遍：本機開發 → AI 審查 → 部署</Agenda>
      <Agenda n="04">實際運行紀錄</Agenda>
      <Agenda n="05">總結</Agenda>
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

// 橫向時間軸：一條帶箭頭的軸線，四個節點平均分布
const Timeline = ({ top, children }: { top: number; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: PAD, right: PAD, top }}>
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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28 }}>{children}</div>
  </div>
);

const Origin: Page = () => (
  <div style={fill}>
    <Header eyebrow="緣起" title="AI 從「幫忙寫程式」，延伸到「幫忙把關」" />
    <Timeline top={290}>
      <Milestone when="2025 年" title="架構調整與效能優化">
        技術重心放在前端架構調整，以及頁面效能優化。
      </Milestone>
      <Milestone when="2025 年底" title="資安成為優先事項">
        IDTT 員工大會上，Peter 一再強調公司的資安。
      </Milestone>
      <Milestone when="2026 上半年" title="開發階段資安防護">
        四個前端專案導入提交前的機密掃描、ESLint 資安規則和 AI 資安 skill。
      </Milestone>
      <Milestone when="2026 下半年" title="AI 進入 CI/CD" highlight>
        把 AOAI 接進 Azure Pipeline，完成 IIPS 的 AI Code Review Agent。
      </Milestone>
    </Timeline>
    <Banner top={700}>
      <b>下半年要解決的問題：</b>AI 寫程式越來越快，人看不完。能不能讓 AI 在 Pipeline 裡幫忙審查，而且<Hi>審查本身也值得信任？</Hi>
    </Banner>
    <Footer />
  </div>
);

// ── 03 學習來源：這場演講 ─────────────────────────────────

const Talk: Page = () => (
  <div style={fill}>
    <Header
      eyebrow="學習來源 · AI Engineer Code Summit 2026 · All Code Is Slop (Except Mine)"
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
    <Source>資料來源：YouTube @aiDotEngineer、ai.engineer/speakers/lauren-tan、演講逐字稿</Source>
    <Footer />
  </div>
);

// ── 04 倒三角驗證圖 ──────────────────────────────────────

// 倒三角各層顏色
const L1 = '#1f5c4a';
const L2 = '#2f7d68';
const L3 = '#4479ad';
const L4 = '#9b87c0';
const L5 = '#b07a8c';

// 自製倒三角：寬 860、高 470，尖端朝下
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
  subOutside,
  sy = 1,
}: {
  y0: number;
  y1: number;
  fill: string;
  label: string;
  sub?: string;
  labelY: number;
  subOutside?: boolean;
  // 垂直拉長倍數：只拉形狀，文字維持原尺寸、跟著色塊中心移動
  sy?: number;
}) => {
  const c = PW / 2;
  const top = y0 === 0 ? 0 : y0 + 5;
  const bottom = y1 === PH ? PH : y1 - 5;
  const points = `${c - halfAt(top)},${top * sy} ${c + halfAt(top)},${top * sy} ${c + halfAt(bottom)},${bottom * sy} ${c - halfAt(bottom)},${bottom * sy}`;
  const shift = ((y0 + y1) / 2) * (sy - 1);
  const ly = labelY + shift;
  const subY = ly + 20;
  const subEdge = c + halfAt(subY / sy);
  return (
    <g>
      <polygon points={points} fill={bandFill} />
      <text x={c} y={ly} textAnchor="middle" fontSize={30} fontWeight={800} fill="#ffffff" fontFamily="Microsoft JhengHei, PingFang TC, sans-serif">
        {label}
      </text>
      {sub && subOutside && (
        // 底層三角太窄放不下副標，改放在色塊右側，用同色標籤連過去
        <g>
          <line
            x1={subEdge - 6}
            y1={subY}
            x2={subEdge + 34}
            y2={subY}
            stroke={bandFill}
            strokeWidth={3}
          />
          <rect
            x={subEdge + 34}
            y={subY - 22}
            width={220}
            height={44}
            rx={22}
            fill={bandFill}
          />
          <text
            x={subEdge + 34 + 110}
            y={subY + 8}
            textAnchor="middle"
            fontSize={22}
            fontWeight={800}
            fill="#ffffff"
            fontFamily="Microsoft JhengHei, PingFang TC, sans-serif"
          >
            {sub}
          </text>
        </g>
      )}
      {sub && !subOutside && (
        <text x={c} y={ly + 32} textAnchor="middle" fontSize={20} fill="rgba(255,255,255,0.85)" fontFamily="Microsoft JhengHei, PingFang TC, sans-serif">
          {sub}
        </text>
      )}
    </g>
  );
};

// 五層防線圖：左側成本箭頭＋分層色塊
const PyramidFigure = ({ children, sy = 1 }: { children: ReactNode; sy?: number }) => (
  <>
    <div
      style={{
        position: 'absolute',
        left: PAD - 10,
        top: 300,
        height: PH * sy,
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
      height={PH * sy + 8}
      viewBox={`-4 -4 ${PW + 8} ${PH * sy + 8}`}
      style={{ position: 'absolute', left: 196, top: 296 }}
    >
      {children}
    </svg>
  </>
);

// 第 4、5 頁共用：倒三角整組縮成 80% 讓出右欄寬度，再垂直拉長補回高度
const SY = 1.45;
const CompactPyramid = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'absolute', inset: 0, transform: 'scale(0.8)', transformOrigin: `${PAD - 10}px 296px` }}>
    <PyramidFigure sy={SY}>{children}</PyramidFigure>
  </div>
);

const Pyramid: Page = () => (
  <div style={fill}>
    <Header eyebrow="演講的核心 · 五層防線" title="讓 AI 值得信任的五層防線：成本由低到高，優先投入上層" />
    <CompactPyramid>
      <Band y0={0} y1={100} fill={L1} label="程式碼本身" sub="API 設計、架構、重構" sy={SY} labelY={46} />
      <Band y0={100} y1={195} fill={L2} label="靜態分析" sub="lint、型別、編譯器、測試、CI" sy={SY} labelY={142} />
      <Band y0={195} y1={280} fill={L3} label="驗證" sub="執行時驗證、形式驗證" sy={SY} labelY={233} />
      <Band y0={280} y1={355} fill={L4} label="文字規則" sub="AGENTS.md、skills" sy={SY} labelY={312} />
      <Band y0={355} y1={PH} fill={L5} label="人工審查" sy={SY} labelY={398} />
    </CompactPyramid>
    <Col left={930} width={870} gap={20}>
      <div style={{ fontSize: 22, color: muted }}>
        <span style={{ display: 'inline-block', width: 18, height: 18, background: `linear-gradient(90deg, ${L1} 50%, ${L2} 50%)`, borderRadius: 4, marginRight: 10, verticalAlign: -2 }} />
        上兩層是確定性的：寫錯一定會被擋
      </div>
      <div
        style={{
          background: pinkSoft,
          borderLeft: '6px solid var(--osd-accent)',
          borderRadius: 8,
          padding: '12px 20px',
          fontSize: 24,
          lineHeight: 1.5,
        }}
      >
        <b>由上到下是成本排序，不是執行順序。</b>第 4 層規則其實最先用到。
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
      <div
        style={{
          marginTop: 10,
          background: 'var(--osd-text)',
          color: '#fff',
          borderRadius: 'var(--osd-radius)',
          padding: '20px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ fontSize: 28, lineHeight: 1.5 }}>
          每次糾正 AI 時，想想怎麼把它變成一條<Hi>確定性的檢查</Hi>，而不是在 rules 或 AGENTS.md 多加一行。
        </div>
        <div style={{ fontSize: 18, color: '#a8a8a8' }}>
          — Lauren Tan〈All Code Is Slop (Except Mine)〉，AI Engineer Code Summit 2026
        </div>
      </div>
    </Col>
    <Footer />
  </div>
);

// ── 05 套用到 IIPS：AI Code Review Agent 在第 5 層 ─────────

// 執行順序的一步：底色＝所屬層的顏色，對照左邊倒三角
const StepRow = ({
  n,
  when,
  layers,
  children,
  example,
}: {
  n: string;
  when: string;
  layers: { label: string; color: string }[];
  children: ReactNode;
  example?: string;
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '190px 1fr 150px',
      gap: 18,
      alignItems: 'center',
      padding: '10px 18px',
      borderRadius: 10,
      borderLeft: `8px solid ${layers[0].color}`,
      background: `${layers[0].color}22`,
    }}
  >
    <div style={{ fontSize: 24, fontWeight: 800 }}>
      <span style={{ color: muted }}>{n}</span> {when}
    </div>
    <div style={{ fontSize: 23, lineHeight: 1.4 }}>
      {children}
      {example && <div style={{ fontFamily: mono, fontSize: 18, color: '#444', marginTop: 2 }}>例：{example}</div>}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
      {layers.map((l) => (
        <span key={l.label} style={{ background: l.color, color: '#fff', fontSize: 18, fontWeight: 800, borderRadius: 999, padding: '2px 12px', whiteSpace: 'nowrap' }}>
          {l.label}
        </span>
      ))}
    </div>
  </div>
);

const Mvp: Page = () => (
  <div style={fill}>
    <Header eyebrow="導入策略 · IIPS 前端" title="實際執行順序：五層防線出現在開發流程的哪裡" />
    <FlowTracker note="總覽：接下來照這三段往下講" />
    <CompactPyramid>
      <Band y0={0} y1={100} fill={L1} label="程式碼本身" sub="共用資安函式" sy={SY} labelY={46} />
      <Band y0={100} y1={195} fill={L2} label="靜態分析" sub="secretlint、ESLint、資安測試" sy={SY} labelY={142} />
      <Band y0={195} y1={280} fill={L3} label="驗證" sub="映像檔安全標頭檢查" sy={SY} labelY={233} />
      <Band y0={280} y1={355} fill={L4} label="文字規則" sub="OWASP ASVS 資安規則" sy={SY} labelY={312} />
      <Band y0={355} y1={PH} fill={L5} label="人工審查" sub="＋AI Code Review" sy={SY} labelY={398} subOutside />
    </CompactPyramid>
    <Col left={930} width={870} gap={12}>
      <div style={{ fontSize: 22, color: muted }}>由上到下是<b>實際發生的順序</b>；底色對照左邊倒三角的層</div>
      <StepRow n="1" when="寫程式時" layers={[{ label: '第 4 層', color: L4 }, { label: '第 1 層', color: L1 }]} example="frontend-security.instructions.md">
        AI 先讀資安規則，改用共用資安函式。
      </StepRow>
      <StepRow n="2" when="本機 commit" layers={[{ label: '第 2 層', color: L2 }]} example="vue/no-v-html">
        secretlint 擋金鑰，ESLint 擋危險寫法。
      </StepRow>
      <StepRow n="3" when="Pipeline 建置" layers={[{ label: '第 2 層', color: L2 }]}>
        lint、type-check、資安測試。
      </StepRow>
      <StepRow n="4" when="部署前" layers={[{ label: '第 3 層', color: L3 }]} example="CSP、HSTS 標頭">
        啟動映像檔，檢查安全標頭有沒有送出。
      </StepRow>
      <StepRow n="5" when="Pipeline 審查" layers={[{ label: '第 5 層 AI', color: L5 }]} example="pipelines/ai-review.yml">
        <b>AOAI 讀同一份規則</b>審查這次修改。
      </StepRow>
      <StepRow n="6" when="最後" layers={[{ label: '第 5 層', color: L5 }]}>
        人看報告做決定。
      </StepRow>
    </Col>
    <Footer />
  </div>
);

// 階段卡片（第 6、8 頁共用）

const PhaseCard = ({
  n,
  name,
  trigger,
  highlight = false,
  children,
}: {
  n: string;
  name: string;
  trigger: string;
  highlight?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      flex: 1,
      background: highlight ? pinkSoft : panel,
      borderRadius: 'var(--osd-radius)',
      padding: '28px 32px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, color: 'var(--osd-accent)', fontWeight: 700 }}>{n}</span>
      <span style={{ fontSize: 44, fontWeight: 900 }}>{name}</span>
    </div>
    <div style={{ fontSize: 24, fontWeight: 700, color: muted }}>{trigger}</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
  </div>
);

const PhaseArrow = () => (
  <div style={{ alignSelf: 'center', fontSize: 44, color: faint, fontWeight: 900 }}>→</div>
);

// ── 06 ① 本機開發 ───────────────────────────────────────

const Local: Page = () => (
  <div style={fill}>
    <Header eyebrow="① 本機開發" title="寫程式和 commit 時，先在自己的電腦上擋一次" />
    <FlowTracker active="local" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 280, display: 'flex', gap: 20 }}>
      <PhaseCard n="1" name="AI 寫程式" trigger="AI 開始寫之前，先讀資安規則">
        <Bullet size={27}>
          規則檔：<Nb>frontend-security.instructions.md</Nb>
        </Bullet>
        <Bullet size={27}>
          依據 <b>OWASP ASVS 5.0</b>（L1＋L2），每條標條號
        </Bullet>
        <Bullet size={27}>
          分類對照 <b>OWASP Top 10:2025</b>
        </Bullet>
        <Bullet size={27}>
          開網址、上傳、匯出改用共用資安函式
        </Bullet>
      </PhaseCard>
      <PhaseArrow />
      <PhaseCard n="2" name="git commit" trigger="commit 時自動檢查（husky＋lint-staged）" highlight>
        <Bullet size={27}>secretlint 擋金鑰、密碼、JWT</Bullet>
        <Bullet size={27}>
          ESLint 擋 <Nb>v-html</Nb>、eval、<Nb>javascript:</Nb> 網址
        </Bullet>
        <Bullet size={27}>有違規，commit 就失敗</Bullet>
      </PhaseCard>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 770,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 24,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontWeight: 800, color: muted, marginRight: 6 }}>規則涵蓋 6 類</span>
      {['機密處理', 'XSS 與使用者輸入', '檔案上傳', '敏感資料記錄', '相依套件', 'Vue 官方資安指南'].map((t) => (
        <span key={t} style={{ background: panel, borderRadius: 999, padding: '6px 16px', fontWeight: 700 }}>
          {t}
        </span>
      ))}
    </div>
    <Banner top={850}>
      檢查都過了，才 push 到 develop 或 release，<Hi>進入 Pipeline 的 AI 審查</Hi>。
    </Banner>
    <Footer />
  </div>
);

// ── 07 ② AI 審查：AI 怎麼被呼叫 ───────────────────────────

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

const AiCall: Page = () => (
  <div style={fill}>
    <Header eyebrow="② Pipeline：AI 審查 · AI 怎麼被呼叫" title="AOAI 只能從公司的 K8S 裡面連，所以先打包、再送進去呼叫" />
    <FlowTracker active="review" note="develop、release 都會跑" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 14 }}>
      <FlowStep n="1" title="整理要審查的程式" sub="在建置機器上先跑檢查，收集這次的修改，遮掉機密" />
      <FlowArrow />
      <FlowStep n="2" title="打包，放進公司倉庫" sub="打包成映像檔，放到 Harbor（公司放程式包的倉庫）" />
      <FlowArrow />
      <FlowStep n="3" title="在 K8S 裡呼叫 AI" sub="在 K8S 開一個用完就刪的小程式（Pod），由它呼叫 AOAI" />
      <FlowArrow />
      <FlowStep n="4" title="拿回報告" sub="報告拿回 Pipeline，小程式隨即刪掉" last />
    </div>
    <Col top={440} width={820} gap={12}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>送給 AI 的內容</div>
      <Bullet size={26}>只送這次的修改</Bullet>
      <Bullet size={26}>加上「引用了誰、被誰引用」的檔案，各一層</Bullet>
      <Bullet size={26}>控制檔案數和字數上限，沒送的寫進報告</Bullet>
      <Bullet size={26}>送出前遮掉金鑰、Token、IP、Email</Bullet>
      <CodeBox label="例：送出前的遮罩" size={20}>
        <Bad>{"- Authorization: 'Bearer eyJhbGciOi...'"}</Bad>
        <Good>{"+ Authorization: 'Bearer [REDACTED:JWT]'"}</Good>
      </CodeBox>
    </Col>
    <Col left={1000} top={440} width={800} gap={12}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>安全上的設計</div>
      <Bullet size={26}>
        <b>金鑰不留在機器上</b>：不寫成檔案
      </Bullet>
      <Bullet size={26}>
        <b>只放必要內容</b>：程式包不含其他原始碼
      </Bullet>
      <Bullet size={26}>
        <b>不會拿錯版本</b>：用唯一編號指定程式包
      </Bullet>
      <Bullet size={26}>
        <b>AI 的回答先過濾</b>：不會被當成指令執行
      </Bullet>
      <Bullet size={26}>
        <b>用完就刪</b>：最多跑 10 分鐘，連同金鑰一起刪
      </Bullet>
    </Col>
    <Footer />
  </div>
);

// ── 08 ② AI 審查：develop 與 release 各做什麼 ──────────────

const StatusRow = ({ label, tone, children }: { label: string; tone: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: 18, alignItems: 'baseline', fontSize: 27, lineHeight: 1.5 }}>
    <span style={{ fontWeight: 900, color: tone }}>{label}</span>
    <span>{children}</span>
  </div>
);

const AiWork: Page = () => (
  <div style={fill}>
    <Header eyebrow="② Pipeline：AI 審查 · develop 與 release" title="同一個 Agent：develop 找問題，release 找測試失敗的原因" />
    <FlowTracker active="review" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 270, display: 'flex', gap: 24 }}>
      <PhaseCard n="A" name="推上 develop" trigger="平常開發：AI 審查這次的修改">
        <Bullet size={26}>看資安漏洞、會讓功能壞掉的修改、違反分層架構</Bullet>
        <div style={{ background: '#fff', borderRadius: 12, padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <StatusRow label="已確認" tone={red}>有程式碼證據</StatusRow>
          <StatusRow label="待確認" tone={amber}>要人補充或驗證</StatusRow>
          <StatusRow label="建議" tone={muted}>不影響功能</StatusRow>
        </div>
        <Bullet size={26}>只提醒，不擋部署</Bullet>
        <Bullet size={26}>
          確定是誤判，登記在 <Nb>triage-decisions.json</Nb>
        </Bullet>
      </PhaseCard>
      <PhaseCard n="B" name="推上 release" trigger="要上 STAGE：先跑測試，失敗時 AI 找原因" highlight>
        <Bullet size={26}>用假資料跑 4 組程式測試，不連 STAGE 網站</Bullet>
        <Bullet size={26}>任一組失敗就擋 STAGE 部署</Bullet>
        <Bullet size={26}>失敗時 AOAI 推測原因，「事實」和「推測」分開寫</Bullet>
        <Bullet size={26}>追蹤 develop 的問題有沒有人處理</Bullet>
      </PhaseCard>
    </div>
    <Banner top={830}>
      <Hi>AI 負責找問題、找原因</Hi>；擋不擋部署，交給下一段的確定性規則。
    </Banner>
    <Footer />
  </div>
);

// ── 09 ③ 部署：品質閘道與部署後檢查 ───────────────────────────────────

const Deploy: Page = () => (
  <div style={fill}>
    <Header eyebrow="③ Pipeline：部署 · 品質閘道與部署後檢查" title="擋不擋部署，由確定性的規則決定，不是 AI" />
    <FlowTracker active="deploy" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 280, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <DecideRow when="lint、型別、secretlint、資安測試沒過" result="擋下（develop、release 都擋）" tone={red} />
      <DecideRow when="release 程式測試沒過" result="擋下 STAGE 部署" tone={red} />
      <DecideRow when="AI 審查發現問題" result="只提醒，請人確認" tone={amber} />
      <DecideRow when="develop 的問題到 release 還沒確認" result="提出警告" tone={amber} />
      <DecideRow when="AOAI 連不上，沒審查完" result="標「審查未完成」，不算通過" tone={muted} />
    </div>
    <Col top={700} width={1680} gap={14}>
      <Point lead="部署後" size={28}>
        確認網站首頁和主程式都能載入，把 AI 審查結論和部署結果寫成一份報告。STAGE 網站異常時判定失敗。
      </Point>
      <Point lead="之後可以調整" size={28}>
        已預留「AI 確認的嚴重問題也擋」的設定（<Nb>block-confirmed-critical</Nb>），等量過誤報率再決定。
      </Point>
    </Col>
    <Source>設定：pipelines/ai-review.yml 的 REVIEW_BLOCK_POLICY；判斷邏輯：scripts/ai-review/quality-gate.mjs</Source>
    <Footer />
  </div>
);

// ── 10–12 實際運行紀錄（證據頁）──────────────────────────

// 截圖的出處：主管可以照建置編號回 Azure DevOps 查
type Evidence = { build: string; date: string; commit: string; url: string };

// 原始報告的連結：簡報時點了直接開 Azure DevOps 那次的執行結果
const buildUrl = (id: number) => `https://dev.azure.com/FET-IDTT/prod-iips/_build/results?buildId=${id}`;

const ReportLink = ({ href, size = 22 }: { href: string; size?: number }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: 'inline-block',
      padding: '6px 18px',
      borderRadius: 999,
      background: 'var(--osd-accent)',
      color: '#fff',
      fontSize: size,
      fontWeight: 800,
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    }}
  >
    在 Azure DevOps 開啟原始報告 ↗
  </a>
);

// ── 驗證案例設計與觸發流程 ──

// 觸發流程的一步：編號、做了什麼、結果
const DemoStep = ({ n, what, result, tone }: { n: string; what: string; result: ReactNode; tone: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 16, alignItems: 'start' }}>
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: tone,
        color: '#fff',
        fontWeight: 900,
        fontSize: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {n}
    </div>
    <div>
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.4 }}>{what}</div>
      <div style={{ fontSize: 24, color: muted, lineHeight: 1.45, marginTop: 2 }}>{result}</div>
    </div>
  </div>
);

const DemoSetup: Page = () => (
  <div style={fill}>
    <Header eyebrow="實際運行紀錄 · 驗證案例設計" title="驗證案例：移除 Token 網址檢查，實測開發到部署的三階段把關" />
    <FlowTracker active="review" note="實際運行紀錄" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 900, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <CodeBox label="驗證調整：src/api/axios/axiosIns.ts（第 103 行）" size={21}>
        <div style={{ color: '#8a8a8a' }}>// 原本：僅對站內受保護 API 帶入登入 Token</div>
        <Good>{'- if (authStore.accessToken && isProtectedAuthRequest(url) && !isExternal(url)) {'}</Good>
        <div style={{ color: '#8a8a8a', marginTop: 6 }}>// 驗證案例：移除目標網址檢查，只要已登入就一律帶入</div>
        <Bad>{'+ if (authStore.accessToken) {   ← 未檢查目標網址即送出 Token'}</Bad>
        <div>{"    config.headers.set('Authorization', `Bearer ${token}`)"}</div>
        <div>{'  }'}</div>
      </CodeBox>
      <div style={{ background: panel, borderRadius: 14, padding: '16px 28px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: red }}>風險說明</div>
        <Bullet size={24}>
          呼叫 <Nb>/noauth/*</Nb> 或外部第三方網址時，也會自動帶上登入者的 Bearer Token
        </Bullet>
        <Bullet size={24}>第三方服務取得 Token 後，就能冒用目前登入者的權限存取資料</Bullet>
        <Bullet size={24}>語法與型別完全合法，ESLint 與 secretlint 都不會報錯</Bullet>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1080, right: PAD, top: 262, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>實際走完三段流程</div>
      <DemoStep n="1" what="本機 commit ＋ develop 自動檢查" tone={green} result="secretlint、ESLint、型別、資安測試全部放行" />
      <DemoStep n="2" what="develop：AI 審查抓到，標「待確認」" tone={amber} result="develop_20261218.4 只提醒不擋部署（下一頁）" />
      <DemoStep n="3" what="release：測試閘道直接擋下 STAGE" tone={red} result="API 整合測試失敗，AI 推測出具體根因（第 12 頁）" />
      <DemoStep n="4" what="依報告修正並登記確認紀錄" tone={green} result="補回網址檢查，登記於 triage-decisions.json" />
      <DemoStep n="5" what="重推 release，測試全過並驗證上線" tone={green} result="部署後自動驗首頁與主程式，產出同一份報告" />
    </div>
    <Banner top={872}>
      同一項資安風險走完完整流程：靜態檢查放行 → <Hi>develop AI 預警</Hi> → <Hi>release 測試阻擋並由 AI 診斷根因</Hi>。
    </Banner>
    <Footer />
  </div>
);

// ── 原文摘錄版：報告文字用大字照抄，右邊放原始截圖縮圖證明出處 ──

const reportBg = '#2b2b2b';
const reportCode = '#9fc6ff';

// 報告裡的程式碼、檔名
const RCode = ({ children }: { children: ReactNode }) => (
  <span style={{ fontFamily: mono, fontSize: '0.85em', color: reportCode }}>{children}</span>
);

// 摘錄裡的編號，對應下方重點
const Badge = ({ n }: { n: string }) => (
  <span
    style={{
      display: 'inline-block',
      background: 'var(--osd-accent)',
      color: '#fff',
      fontWeight: 800,
      fontSize: 22,
      lineHeight: '32px',
      padding: '0 10px',
      borderRadius: 6,
      marginRight: 12,
      verticalAlign: 'middle',
    }}
  >
    {n}
  </span>
);

// 摘錄的一段：小標＋內容
const RLine = ({ head, children }: { head?: ReactNode; children?: ReactNode }) => (
  <div style={{ fontSize: 27, lineHeight: 1.5 }}>
    {head && <b>{head}</b>}
    {children}
  </div>
);

const QuotePage = ({
  n,
  phase,
  stage,
  title,
  quote,
  points,
  source,
  label = 'AI 審查報告 · 原文摘錄',
}: {
  n: 1 | 2 | 3;
  phase: '開發' | '測試' | '部署';
  stage: Stage;
  title: string;
  label?: string;
  quote: ReactNode;
  points: { lead: string; text: ReactNode }[];
  source: Evidence;
}) => (
  <div style={fill}>
    <Header eyebrow={`實際運行紀錄 ${n}/3 · ${phase}`} title={title} />
    <FlowTracker active={stage} note="實際運行紀錄" />
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 262,
        width: 1090,
        height: 660,
        boxSizing: 'border-box',
        background: reportBg,
        color: '#f2f2f2',
        borderRadius: 'var(--osd-radius)',
        padding: '28px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <div style={{ fontSize: 22, color: '#a8a8a8', letterSpacing: '0.04em' }}>{label}</div>
      {quote}
    </div>
    <div style={{ position: 'absolute', left: 1260, right: PAD, top: 262, display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div
        style={{
          background: panel,
          borderRadius: 'var(--osd-radius)',
          padding: '22px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>原始執行紀錄</div>
        <div style={{ fontFamily: mono, fontSize: 22, fontWeight: 700 }}>{source.build}</div>
        <div>
          <ReportLink href={source.url} size={24} />
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {points.map((p) => (
          <Point key={p.lead} lead={p.lead} size={28}>
            {p.text}
          </Point>
        ))}
      </div>
    </div>
    <Source>
      出處：Azure DevOps · service-iips-frontend · 建置 {source.build} · {source.date} · commit {source.commit}
    </Source>
    <Footer />
  </div>
);

const EvidenceDev: Page = () => (
  <QuotePage
    n={1}
    phase="開發"
    stage="review"
    title="靜態檢查全部放行，AI 審查抓到 Token 外洩風險"
    quote={
      <>
        <div style={{ fontSize: 36, fontWeight: 800 }}>AI 審查發現 2 項問題，請人工確認</div>
        <div style={{ borderLeft: '5px solid var(--osd-accent)', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <RLine head="1. 外部請求也會收到登入 Token">
            <span style={{ color: '#ffd27d', fontWeight: 800 }}>（待確認）</span>
          </RLine>
          <RLine>
            <RCode>src/api/axios/axiosIns.ts:103</RCode>
          </RLine>
          <RLine head="影響：">
            若有頁面或 API 封裝以此實例呼叫第三方服務，該服務會取得目前登入者的 Token，可能存取其授權範圍內的資料或操作。
          </RLine>
          <RLine head="修正：">
            恢復只對受保護的站內 API 帶入 Token 的條件；若確有串接需求，改用獨立 <RCode>axios</RCode> 實例或受信任來源白名單。
          </RLine>
        </div>
        <RLine head="備註：">AI 依上下文未見實際外部呼叫點，因此誠實標為「待確認」；不誇大把握度。</RLine>
      </>
    }
    points={[
      { lead: '標明把握度', text: '點出檔案與行號，並說明因未見外部呼叫端先標「待確認」' },
      { lead: '只提醒不擋', text: 'post-deploy 標示「有待確認項目（未阻擋）」' },
      { lead: '持續追蹤', text: '未處理前，推上 release 會再列出來提醒' },
    ]}
    source={{
      build: 'develop_20261218.4',
      date: '2026-12-18',
      commit: '8af2f71e（驗證案例，已還原）',
      url: buildUrl(239199),
    }}
  />
);

const EvidenceTest: Page = () => (
  <QuotePage
    n={2}
    phase="測試"
    stage="review"
    title="同一風險進入 release：測試閘道阻擋 STAGE，AI 診斷根因"
    quote={
      <>
        <div style={{ fontSize: 33, fontWeight: 800 }}>
          <Badge n="①" />
          已阻擋 Stage 部署：1 項自動檢查或自動測試未通過
        </div>
        <RLine head="執行結果：">總計 101｜通過 100｜失敗 1（耗時 15 秒）</RLine>
        <RLine>❌ API 整合與錯誤處理測試：通過 3／失敗 1</RLine>
        <RLine head={<><Badge n="②" />develop 審查問題的追蹤</>} />
        <RLine>
          [仍未解決]（嚴重）外部請求也會收到登入 Token — <RCode>axiosIns.ts:103</RCode>
        </RLine>
        <RLine head={<><Badge n="③" />已由測試證實的失敗（事實）</>} />
        <RLine>
          <RCode>api-integration.test.mjs</RCode>：預期 <RCode>null</RCode>，實際收到 <RCode>Bearer [REDACTED:TOKEN]</RCode>
        </RLine>
        <RLine head="AI 推測的可能根本原因（推測，需開發者驗證）" />
        <RLine>
          <RCode>axiosIns.ts</RCode> 無條件設定 <RCode>Authorization</RCode>，diff 顯示受保護路徑與非外部網址檢查已被移除；建議恢復判斷。
        </RLine>
      </>
    }
    points={[
      { lead: '① 由測試擋', text: 'API 整合測試失敗，STAGE 部署直接擋下' },
      { lead: '② 跨分支追蹤', text: 'develop 抓到的同一題，到 release 標「仍未解決」' },
      { lead: '③ 事實與推測分開', text: '錯誤裡的 token 已遮罩，AI 精準指出移除檢查的根因' },
    ]}
    source={{
      build: 'release_20261218.2',
      date: '2026-12-18',
      commit: '2256371e',
      url: 'https://dev.azure.com/FET-IDTT/prod-iips/_build',
    }}
  />
);

const EvidenceDeploy: Page = () => (
  <QuotePage
    n={3}
    phase="部署"
    stage="deploy"
    title="修正並登記後重推：101 項全過、部署完成且同一份報告驗收"
    label="部署後報告（post-deploy ＋ report）· 原文摘錄"
    quote={
      <>
        <div style={{ fontSize: 38, fontWeight: 800 }}>
          <Badge n="①" />
          部署結果（stage）：<span style={{ color: '#7ee2a8' }}>✅ 網站正常</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '270px 1fr', rowGap: 10, columnGap: 18, fontSize: 25, lineHeight: 1.4 }}>
          <b>網址 ／ 建置</b>
          <span>
            <RCode>https://iips-stag.fareastone.com.tw</RCode>（<RCode>release_20261218.3</RCode>）
          </span>
          <b>驗證內容</b>
          <span>
            首頁 HTTP 200，主程式 <RCode>/assets/index-DliBHNHC.js</RCode> HTTP 200
          </span>
          <b>AI Code Review</b>
          <span>⚠️ 有待確認項目（未阻擋：AI 只提醒，不擋部署）</span>
        </div>
        <div style={{ borderTop: '1px solid #4a4a4a', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <RLine head={<><Badge n="②" />release 程式測試結果：</>}>
            總計 101｜通過 101｜失敗 0（API 整合測試 4／4 通過）
          </RLine>
          <RLine head={<><Badge n="③" />develop 審查問題追蹤：</>}>
            <span style={{ color: '#7ee2a8', fontWeight: 800 }}>[已修正]</span>（嚴重）外部請求也會收到登入 Token —{' '}
            <RCode>axiosIns.ts:103</RCode>
          </RLine>
        </div>
      </>
    }
    points={[
      { lead: '① 部署後自動驗', text: '檢查首頁與主程式皆 HTTP 200，判定網站正常' },
      { lead: '② 測試全綠放行', text: '101 項測試全部通過，API 整合測試從失敗變通過' },
      { lead: '③ 追蹤閉環', text: 'axiosIns 問題已標「已修正」，剩餘低風險項只提醒不擋' },
    ]}
    source={{
      build: 'release_20261218.3',
      date: '2026-12-18',
      commit: '621919cd（修正提交 bae43a65 合併後部署）',
      url: 'https://dev.azure.com/FET-IDTT/prod-iips/_build',
    }}
  />
);

// ── 13 總結 ─────────────────────────────────────────────

const SummaryRow = ({ n, name, children }: { n: string; name: string; children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '260px 1fr',
      gap: 32,
      alignItems: 'baseline',
      padding: '30px 0',
      borderBottom: `2px solid ${panel}`,
    }}
  >
    <div style={{ fontSize: 48, fontWeight: 900 }}>
      <span style={{ color: green }}>{n}</span> {name}
    </div>
    <div style={{ fontSize: 38, lineHeight: 1.45 }}>{children}</div>
  </div>
);

const Takeaways: Page = () => (
  <div style={fill}>
    <Header eyebrow="總結" title="AI 的角色，從「幫忙寫」延伸到「幫忙把關」" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 290, display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 32, fontWeight: 800, color: muted, marginBottom: 6 }}>Code Review Agent 做了什麼</div>
      <SummaryRow n="1" name="開發">審查每次修改，問題標明把握度</SummaryRow>
      <SummaryRow n="2" name="測試">release 測試失敗時診斷原因，追蹤 develop 問題</SummaryRow>
      <SummaryRow n="3" name="部署">確定性規則決定擋不擋，部署後出報告</SummaryRow>
    </div>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: '把 AOAI 接進 Pipeline：IIPS 的 AI Code Review Agent',
  createdAt: '2026-12-14T07:06:10.225Z',
};

export default [
  Cover,
  Origin,
  Talk,
  Pyramid,
  Mvp,
  Local,
  AiCall,
  AiWork,
  Deploy,
  DemoSetup,
  EvidenceDev,
  EvidenceTest,
  EvidenceDeploy,
  Takeaways,
] satisfies Page[];

// 講稿：口語化、可以照著念。【 】裡是動作提示，不用念出來
export const notes: (string | undefined)[] = [
  // 01 封面
  `【開場，先深呼吸，看著大家】
大家好，我是 Ken。
今天想跟大家分享我下半年做的一個東西：
我把公司的 Azure OpenAI，就是大家常聽到的 AOAI，接進 IIPS 前端的 Azure Pipeline，
做成一個會幫忙審查程式的 AI，我叫它 AI Code Review Agent。

【指右邊議程】
今天大概分五個部分：
第一，為什麼需要 AI 來審查；
第二，AI 審查在整個防線裡面，放在哪個位置；
第三，我會照實際的流程走一遍，從本機開發、到 Pipeline 裡的 AI 審查、再到部署；
第四，看幾份實際跑出來的紀錄，證明它真的在運作；
最後做個總結。
好，那我們開始。`,
  // 02 緣起
  `【換頁】
先講一下，為什麼會做這件事。我照時間軸，從左邊講到右邊。

2025 年，我的重心主要放在前端架構調整，還有頁面的效能優化。

到了 2025 年底，IDTT 的員工大會上，Peter 一直強調公司的資安。
從那時候開始，資安就變成我們的優先事項。

所以 2026 上半年，我在四個前端專案，IIPS、DMP、5G 共桿，還有 Gogoro UPS，
加上了開發階段的資安防護。簡單講就是三件事：
commit 之前，自動檢查有沒有把密碼、金鑰寫進程式；
用 ESLint 擋掉危險的寫法；
還有讓 AI 寫程式的時候，自動套用資安規則。

到了下半年，就是今天的主題：把 AOAI 接進 Pipeline，做成 AI Code Review Agent。

【指下面黑色那條】
那為什麼要做？
因為現在 AI 寫程式越來越快，改的東西越來越多，老實說，人已經看不完了。
所以我就想，能不能讓 AI 在 Pipeline 裡幫忙審查？
但是 AI 也會看錯。
所以真正的問題是：讓 AI 幫忙審查，那這個審查本身，我們要怎麼信任它？`,
  // 03 演講
  `【換頁】
這個問題，我是從一場演講找到方向的。

YouTube 上有一個頻道叫 AI Engineer，他們會把研討會的演講免費放上網，到現在已經有一千五百場以上。
我挑的這場，標題叫 All Code Is Slop, Except Mine。
Slop 的意思，是 AI 大量產出、但品質很粗糙的程式。
這個標題有點開玩笑，意思是「大家寫的都是垃圾，除了我的」。

她要回答的，就是上面這個問題：AI 寫得比人看得快，要怎麼信任它？
她的答案是：不能靠人多看幾眼，要靠專案的環境，自動幫你把關。

【指四張卡片】
下面四張卡片是她的四個重點，我一個一個講。

第一，信任來自環境。
不是閉著眼睛相信 AI，而是把它工作的環境弄好，讓它一開始就做對。

第二，程式碼是 AI 最大的輸入。
專案裡如果有偷懶的寫法，AI 會以為「喔，這個專案就是這樣寫」，然後一直複製。
她舉了一個例子：AI 很愛用 setTimeout 來打補丁，還會寫註解幫自己找理由，結果整個專案到處都是計時器。

第三，每糾正一次，就變成一個自動檢查。
發現 AI 犯錯，不要只在規則檔多寫一行「請不要這樣做」，
而是寫成 lint 規則，或從架構上讓它根本寫不出來。

第四，先打基礎，再談自動化。
流程本身是壞的，自動化只會讓爛程式產出得更快。所以先從一條 lint 規則開始就好。

【指下面講者介紹】
講者叫 Lauren Tan，她待過 Netflix 和 Meta 的 React 團隊，是 React Compiler 的核心成員，現在在 SpaceXSI 開發 Grok Bot。
她一個月上線三千個 PR，團隊的 PR 被退回的比例，只有大概百分之零點五。
所以她講的這套方法，是有實際成果在支撐的。

她把這套方法整理成五層，我們看下一頁。`,
  // 04 五層防線
  `【換頁】
這張圖就是她提出的五層防線。它是一個倒三角形，從上到下有五層。

【指左邊箭頭】
先看左邊這個箭頭，寫的是「成本」，上面低、下面高。
這個成本，不是說導入要花多少錢，
而是：每一次要靠這一層抓到問題，要付出多少代價。

為什麼越下面越貴？我用三句話講：
第一，上面的做一次就好，之後電腦自動擋；最下面的人工審查，每改一次程式，就要有人重看一次。
第二，上面的檢查是確定的，寫錯一定擋；越下面越靠判斷，不管是 AI 還是人，都可能看漏。
第三，程式量變多的時候，工具一樣擋得住；靠人看的話，就會越來越看不完。

【指右邊每一層】
接下來我從上往下，很快講一遍。

第 1 層，程式碼本身。
例如開外部網址，我們做一個共用函式，大家都用它，就不會有人忘記加安全設定。錯的寫法，根本寫不出來。

第 2 層，靜態分析，就是 ESLint 這類工具。
commit 的時候，幾秒鐘就檢查完，寫錯直接擋下來。

第 3 層，驗證。
把程式真的跑起來檢查。會多花幾分鐘，但還是電腦自動做。

第 4 層，文字規則，就是我們寫給 AI 看的規則文件。
寫起來很容易，但 AI 讀了不一定照做，所以靠不太住。

第 5 層，人工審查。
最花時間，人也會累、會漏看，所以放在最後一關。

【指粉紅色那條】
這邊要特別提醒一下：從上到下是「成本」的排序，不是執行的順序。
像第 4 層的規則，其實是最早用到的，AI 一開始寫程式就會先讀。
它排在第 4 層，是因為它沒有強制力。

所以她的建議很簡單：同一個問題，能在上面擋，就不要留到下面。
舉個例子，「不能用 v-html」這件事，
與其寫在規則裡拜託 AI 注意，再請同事幫忙看，
不如直接寫成 ESLint 規則，commit 的時候就擋掉。

【指右下黑色那句】
右下角這句是她的原話：
每次糾正 AI 的時候，想想怎麼把它變成一條確定性的檢查，而不是在規則檔多加一行。

這也是為什麼，我把 AI 審查放在最下面一層。
它很有用，但它是最後一道防線，不是第一道。
所以在我的設計裡，AI 負責找問題；真正決定擋不擋部署的，還是那些確定的檢查。`,
  // 05 實際執行順序
  `【換頁】
剛剛那張是講者的原圖，排的是成本。
這一頁，我把它換成 IIPS 實際的執行順序。

【指右邊】
右邊由上到下，就是真正發生的先後。每一步的底色，對應左邊倒三角的那一層。

我一步一步講：
第 1 步，寫程式的時候。AI 先讀資安規則，改用共用的資安函式。這是第 4 層加第 1 層。
第 2 步，本機 commit。secretlint 擋金鑰，ESLint 擋危險寫法。這是第 2 層。
第 3 步，Pipeline 建置。再跑一次 lint、型別檢查和資安測試。也是第 2 層。
第 4 步，部署之前。把打包好的程式真的跑起來，看安全標頭有沒有送出去。這是第 3 層。
第 5 步，Pipeline 審查。AOAI 讀同一份資安規則，審查這次的修改。這是第 5 層，由 AI 來做。
第 6 步，最後，人看報告，做決定。也是第 5 層。

大家可以看到，執行的順序跟層數不一樣。
今天的主角，就是第 5 步和第 6 步：AI 先找問題，再由人決定。

【指最上面那條三段流程】
接下來我照流程一段一段講。
最上面這一條，把整個流程分成三段：
第一段，在自己電腦上開發；
第二段，push 之後，Pipeline 裡的 AI 審查；
第三段，Pipeline 的部署。
後面每一頁，上面都會亮起現在講到哪一段。`,
  // 06 ① 本機開發
  `【換頁】
先講第一段，本機開發。大家可以看到，上面亮的是「本機開發」。

這一段有兩件事。

【指左邊卡片】
第一件，AI 寫程式的時候。
AI 動手之前，會先讀我們的資安規則檔。

這份規則不是我自己想的，是照 OWASP 的標準寫的。
OWASP 是一個國際的非營利資安組織，業界很多資安規範都參考它。
我用的是它的 ASVS 5.0，大家可以把它想成一份「應用程式的資安檢查清單」。
它分成 L1、L2、L3 三個等級，越高越嚴格，我們的目標是 L1 加 L2。
規則檔裡每一條都標了對應的條號，所以有人問「為什麼要這樣寫」，都查得到出處。
另外也對照了大家比較常聽到的 OWASP Top 10，就是最常見的十大網站資安風險。

【指下面那排標籤】
規則總共分六類，就是下面這一排：
機密處理、XSS 和使用者輸入、檔案上傳、敏感資料記錄、相依套件，還有 Vue 官方的資安指南。

所以 AI 一開始就知道哪些寫法不能用。
例如開外部網址，就要用我們的共用函式，不能自己寫。

【指右邊卡片】
第二件，git commit 的時候。
我們設定了自動檢查，commit 的時候會跑兩個工具：
secretlint，檢查有沒有不小心把金鑰、密碼寫進程式；
ESLint，檢查有沒有用到危險的寫法，像 v-html、eval。
只要有一個不過，commit 就失敗，程式根本送不出去。

【可選現場示範，約 30 秒：切到 VS Code】
我直接示範一次。
【在程式裡寫一行假的金鑰，執行 git commit】
大家看，commit 被 secretlint 擋下來了，它告訴我哪一行有金鑰。
【把那行刪掉】
刪掉之後，commit 就過了。這一關完全在自己的電腦上，幾秒鐘就跑完。

【指下面黑色那條】
這兩關都過了，才會 push 上去，進入下一段：Pipeline 裡的 AI 審查。`,
  // 07 ② AI 審查：AI 怎麼被呼叫
  `【換頁】
第二段，push 之後，進到 Pipeline 的 AI 審查。
這一頁先講，AI 是怎麼被叫起來的。

先解釋一個名詞：K8S。
大家可以把它想成一個「幫我們跑程式的管理系統」。我們的 IIPS 網站，本來就部署在公司的 K8S 上。

公司的 AOAI 有一個限制：只接受從 K8S 裡面連過來。
可是 Pipeline 建置用的機器在 K8S 外面，直接連不到。
所以我把它拆成四步，就是上面這四格，從左到右：

第一，在建置機器上，先把這次改的程式整理好，把機密遮掉。
第二，把它打包，放到公司的倉庫 Harbor。
大家可以把它想成一個便當，裡面只裝審查需要的東西。
第三，請 K8S 拿這個便當，開一個只用一次的小程式，叫做 Pod。
因為它在 K8S 裡面，所以連得到 AOAI，由它把程式送給 AI 審查。
第四，審查完，報告拿回 Pipeline，這個小程式就刪掉。

【指左下】
左下是送給 AI 的內容。
我們不是把整個專案丟給 AI，只送這次改的東西，再加上直接相關的檔案。
例如改了一個共用函式，就會一起送「誰在呼叫它」，AI 才看得出會不會影響到別的頁面。
送出去之前，會先把金鑰這類東西遮掉。下面就是例子：原本的 token，被換成 REDACTED。

【指右下】
右下是安全上的設計，我挑兩個講：
第一，AI 的金鑰不會寫成檔案留在機器上，用完就跟著刪掉。
第二，AI 的回答會先過濾。因為 Pipeline 會把某些格式的文字當成指令來執行，
不過濾的話，AI 的回答可能被當成指令。
其他幾點，大家可以看一下畫面。`,
  // 08 ② AI 審查：develop 與 release
  `【換頁】
還是在 AI 審查這一段。
同一個 Agent，推到不同的分支，做的事情不一樣。

【指左邊】
左邊是推上 develop，就是平常開發的時候。
AI 會審查這次改的程式，看三件事：有沒有資安漏洞、會不會讓功能壞掉、有沒有違反我們的分層架構。

AI 找到的每個問題，都要標明它有多少把握：
「已確認」，代表有程式碼當證據；
「待確認」，代表需要人再補資料，或實際測試看看；
「建議」，代表不影響功能。
這樣看報告的人，就知道哪些要先看。

在 develop，AI 只提醒，不會擋部署。
因為我們還沒有足夠的資料，證明 AI 的誤判夠少。
如果人確認 AI 看錯了，就登記在 triage-decisions.json 這個檔案，之後就不會再提醒。

【指右邊】
右邊是推上 release，就是要上 STAGE 的版本。
這時候會先跑四組程式測試。
因為 STAGE 外網是關的，所以這些測試是在建置機器上用假資料跑，不連 STAGE 網站。
只要有一組失敗，就擋下 STAGE 部署。

測試失敗的時候，AI 會看錯誤訊息，推測可能的原因。
報告裡會把「測試證實的事實」跟「AI 推測的原因」分開寫，避免大家把 AI 的猜測當成結論。
另外，也會檢查 develop 那時候找到的問題，現在有沒有人處理。

【指下面黑色那條】
這一段用一句話講：AI 負責找問題、找原因；擋不擋部署，交給下一段的規則。`,
  // 09 ③ 部署
  `【換頁】
第三段，Pipeline 的部署。

這一頁的標題就是重點：擋不擋部署，是由固定的規則決定，不是 AI。

規則就是中間這張表，我由上往下念：
第一，lint、型別檢查、secretlint、資安測試，只要有一個沒過，直接擋下。develop 和 release 都一樣。
第二，release 的程式測試沒過，擋下 STAGE 部署。
第三，AI 審查發現問題，只提醒，請人確認。
第四，develop 找到的問題，到了 release 還沒人確認，會提出警告。
第五，AOAI 連不上、沒審查完，會標成「審查未完成」，不算通過。

所以大家可以看到：會擋的，只有確定的檢查和測試。
AI 發現問題，只是提醒；
AI 連不上的時候，也不會卡住部署，但報告會清楚寫「審查未完成」，不會被當成通過。

【指下面兩點】
部署完之後，還會自動檢查網站首頁和主程式能不能正常載入，
再把 AI 審查的結論和部署結果，寫成一份報告。

最後一點：我已經預留了一個設定，可以讓「AI 確認的嚴重問題」也擋部署。
但現在還沒有足夠的資料證明 AI 夠準，所以先不打開。
之後量過誤判的比例，再來決定。`,
  // 10 驗證案例設計
  `【換頁】
前面講的都是設計。接下來我用真實跑完 Azure Pipeline 的紀錄，帶大家看同一個資安風險怎麼走完三個階段。

【指左邊程式碼】
我們在共用的 API 攔截器 axiosIns.ts 建立一個驗證案例。
原本的程式會檢查：只有呼叫站內受保護的 API，才帶入登入者的 Bearer Token。
這個驗證案例把網址檢查拿掉，改成紅色這一行：只要已登入，不論打哪個網址都一律帶入 Token。

【指「風險說明」】
這樣一改，只要有地方呼叫 /noauth 開頭的公開接口，或是外部第三方服務，登入者的 Token 就會跟著送出去。
但這段程式的語法、型別完全合法，ESLint 和 secretlint 都不會報錯。

【指右邊流程，從 1 講到 5】
1，本機 commit 和 develop 的自動檢查全部通過。
2，進到 develop 的 AI 審查，AI 馬上抓到這個問題，標成「待確認」，只提醒不擋部署。
3，接著先不修正，直接把同一個版本合併推上 release。結果 release 的 API 整合測試直接失敗、擋下 STAGE 部署，同時 AI 推測出精準的根因。
4，最後依報告把檢查補回來、登記在確認紀錄裡。
5，再推一次 release，測試全過、部署完成。

【指下面黑色那條】
同一項風險，靜態檢查放行，develop 由 AI 先預警，release 由確定性測試直接阻擋、並由 AI 協助診斷原因。我們直接看這幾份真實報告。`,
  // 11 實際運行紀錄：開發
  `【換頁】
第一份紀錄，是推上 develop 的報告，建置編號 develop_20261218.4。

【指左邊的報告摘錄】
左邊是報告原文摘錄，右上角直接附了 Azure DevOps 原始報告連結，可以隨時點進去查。

【指右邊第一點】
第一，標明把握度。
AI 精準指出是 axiosIns.ts 第 103 行，說明「外部請求也會收到登入 Token」，也給了具體的修正方式。
而且它很誠實：因為這次送審的上下文沒看到實際呼叫外部網址的地方，所以標成「待確認」，不會亂誇大。

【指右邊第二點】
第二，只提醒不擋。
這一次的 post-deploy 標示「有待確認項目（未阻擋）」，它不會卡住開發。

【指右邊第三點】
第三，持續追蹤。
只要工程師還沒修正或登記確認，推上 release 的時候系統還會再列出來。我們看下一頁。`,
  // 12 實際運行紀錄：測試
  `【換頁】
第二份紀錄，是把同一個版本合併推上 release，建置編號 release_20261218.2。

【指框 ①】
第一，由測試擋下部署。
四組程式測試共 101 項，有 1 項沒過，就是 API 整合與錯誤處理測試。
標題直接寫「已阻擋 Stage 部署」。再次強調，擋下來的是確定性測試，不是 AI。

【指框 ②】
第二，跨分支追蹤。
第二段「develop 審查問題的追蹤」，直接把上一頁 develop 抓到的 axiosIns.ts 第 103 行列出來，標成「仍未解決」。

【指框 ③】
第三，事實與推測分開。
「已由測試證實的失敗」列出事實：測試預期不該送 Token，實際卻收到 Bearer，而且連錯誤訊息裡的 Token 都被自動遮罩成 REDACTED。
下面「AI 推測的可能根本原因」，AI 結合 diff 跟錯誤訊息，直接點出是 axiosIns.ts 移除了受保護路徑與非外部網址檢查，並給出修正方向。
工程師打開這份報告，十秒就知道要改哪一行。`,
  // 13 實際運行紀錄：部署
  `【換頁】
最後一份紀錄，是修正完、登記好確認紀錄後再推一次 release，建置編號 release_20261218.3。

【指 ①】
第一，部署後自動驗證。
部署完，Pipeline 會自動檢查 STAGE 網站的首頁和主程式能不能正常載入。
兩個都回 HTTP 200，判定「網站正常」，而且跟 AI 審查結論寫在同一份報告裡。

【指 ②】
第二，測試全綠放行。
四組共 101 項程式測試全部通過，剛剛失敗的 API 整合測試也從失敗變成 4 項全過，所以這次放行部署。

【指 ③】
第三，追蹤閉環。
大家看下面 develop 審查問題追蹤：剛剛那條嚴重的 axiosIns 問題，現在標成綠色的「已修正」。
至於上面 AI Code Review 顯示「有待確認項目，未阻擋」，是因為還有一條低風險的舊測試紀錄尚未登記；這也剛好驗證我們前面的設計：AI 只提醒，不會擋部署。

【補充，被問到再講】
develop 部署到 DEV 的時候，驗證那一欄會寫「未驗證：驗證機器無法連線」。
因為 DEV 外網依資安規定關閉，驗證機器連不到。
連不到就老實標「未驗證」，不會被當成通過。

從發現、阻擋、診斷到修正部署，這三份就是同一個案例完整跑完的真實紀錄。`,
  // 14 總結
  `【換頁】
最後總結一下。

這次做的事，用一句話講就是：AI 的角色，從「幫忙寫程式」，延伸到「幫忙把關」。

Code Review Agent 在三個階段做的事：
開發的時候，審查每一次修改，每個問題都標明 AI 有多少把握。
測試的時候，release 測試失敗，AI 幫忙找原因，也追蹤 develop 的問題有沒有人處理。
部署的時候，由確定的規則決定擋不擋，部署完再出一份報告。

【放慢】
最後一句話：
確定的檢查負責擋，AI 負責找問題、找原因，最後由人來決定。

以上是我今天的分享，謝謝大家。
【停一下】大家有沒有什麼問題？`,
];
