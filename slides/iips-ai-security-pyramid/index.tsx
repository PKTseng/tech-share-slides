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
      whiteSpace: 'pre-wrap',
      boxSizing: 'border-box',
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
      gridTemplateColumns: '230px 1fr',
      gap: 24,
      alignItems: 'baseline',
      fontSize: 27,
      lineHeight: 1.45,
      paddingBottom: 12,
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
        top: 320,
        borderLeft: '4px solid var(--osd-accent)',
        paddingLeft: 44,
        display: 'flex',
        flexDirection: 'column',
        gap: 38,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.08em' }}>今天會講</div>
      <Agenda n="01">從演講得到的啟發與五層防線</Agenda>
      <Agenda n="02">照流程走一遍：本機開發 → AI 審查 → 部署</Agenda>
      <Agenda n="03">Token 案例與測試紀錄</Agenda>
      <Agenda n="04">總結</Agenda>
    </div>
    <div style={{ position: 'absolute', left: PAD + 40, bottom: 110, fontSize: 30, color: muted }}>
      曾伯凱 Ken Tseng · 2026.12
    </div>
  </div>
);

// ── 02 設計靈感：借用演講的核心觀念 ─────────────────────────

const Talk: Page = () => (
  <div style={fill}>
    <Header
      eyebrow="設計靈感 · 借用自 AI Engineer Code Summit 2026 · All Code Is Slop (Except Mine)"
      title="導入 AI 審查前，先從這場演講借一個核心觀念"
    />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 270, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.06em' }}>
        我借來用在 IIPS 的觀念
      </div>
      <div style={{ fontSize: 30, lineHeight: 1.5 }}>
        這場演講談大規模 AI 開發，我取用其中最關鍵的一點：<b>能寫成確定性檢查的先交給工具，AI 只補工具盲區。</b>
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 410,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 28,
      }}
    >
      <Concept n="1" title="確定性檢查優先">
        能用共用層、lint、程式測試明確判定的問題，全部交給工具守住紅線，不讓 AI 用猜的。
      </Concept>
      <Concept n="2" title="AI 專門補盲區">
        把 AI 放在靜態工具看不到的地方：跨檔案影響分析、語意風險偵測，以及測試失敗診斷。
      </Concept>
      <Concept n="3" title="把人留給最終拍板">
        一人開發也能靠「工具＋AI」當第二雙眼先過濾雜訊，風險處置與最終放行仍由工程師拍板。
      </Concept>
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 700,
        borderLeft: '6px solid var(--osd-accent)',
        paddingLeft: 32,
        fontSize: 27,
        lineHeight: 1.6,
      }}
    >
      <b>實戰佐證：</b>講者 Lauren Tan（poteto）在 SpaceXSI 負責開發 Grokbot，團隊靠這套「把關分層」原則，在單月破萬個 PR 的高產量下，仍將回滾率穩定壓在約 0.5%。
    </div>
    <Source>資料來源：AI Engineer · All Code Is Slop (Except Mine) — Lauren Tan 演講逐字稿</Source>
    <Footer />
  </div>
);

// ── 03 倒三角驗證圖 ──────────────────────────────────────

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

// 第 4 頁：倒三角整組縮成 80% 讓出右欄寬度，再垂直拉長補回高度
const SY = 1.45;
const CompactPyramid = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'absolute', inset: 0, transform: 'scale(0.8)', transformOrigin: `${PAD - 10}px 296px` }}>
    <PyramidFigure sy={SY}>{children}</PyramidFigure>
  </div>
);

const Pyramid: Page = () => (
  <div style={fill}>
    <Header eyebrow="借來的觀念落地 · 五層防線" title="用五層成本模型，切出「工具把關」與「AI 審查」的邊界" />
    <CompactPyramid>
      <Band y0={0} y1={100} fill={L1} label="程式碼本身" sub="API 設計、架構、重構" sy={SY} labelY={46} />
      <Band y0={100} y1={195} fill={L2} label="靜態分析" sub="lint、型別檢查、編譯器" sy={SY} labelY={142} />
      <Band y0={195} y1={280} fill={L3} label="驗證" sub="執行時驗證、形式驗證" sy={SY} labelY={233} />
      <Band y0={280} y1={355} fill={L4} label="文字規則" sub="AGENTS.md、skills" sy={SY} labelY={312} />
      <Band y0={355} y1={PH} fill={L5} label="人工審查" sy={SY} labelY={398} />
    </CompactPyramid>
    <Col left={930} width={870} gap={20}>
      <div style={{ fontSize: 22, color: muted }}>
        <span style={{ display: 'inline-block', width: 18, height: 18, background: `linear-gradient(90deg, ${L1} 50%, ${L2} 50%)`, borderRadius: 4, marginRight: 10, verticalAlign: -2 }} />
        前三層由確定性工具守紅線；工具看不到的跨檔案風險，交給 AOAI 與工程師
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
        <b>由上到下是成本排序，不是執行順序。</b>下列為 IIPS 的對應落點。
      </div>
      <LayerRow n="1" name="程式碼本身" color={L1}>統一控管登入 Token 與錯誤過濾，上傳與匯出共用安全檢查。</LayerRow>
      <LayerRow n="2" name="靜態分析" color={L2}>跨專案資安規則擋下高風險網頁寫法；架構跨頁引用即時警告。</LayerRow>
      <LayerRow n="3" name="驗證" color={L3}>打包後先啟動網站實測安全標頭、防竄改通行碼與機密檔封鎖。</LayerRow>
      <LayerRow n="4" name="文字規則" color={L4}>
        說明需要依業務情境判斷的設計取捨與資安原則。
      </LayerRow>
      <LayerRow n="5" name="人工審查" color={L5}>
        成本最高；搭配 AOAI 輔助跨檔案風險與診斷，最終由工程師拍板。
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
          — 意譯自 Lauren Tan〈All Code Is Slop (Except Mine)〉，AI Engineer Code Summit 2026
        </div>
      </div>
    </Col>
    <Footer />
  </div>
);

// ── 04 IIPS 的實際流程 ─────────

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
    <Header eyebrow="導入策略 · IIPS 前端" title="從既有的前端資安檢查，延伸到 AI Code Review" />
    <FlowTracker note="總覽：接下來照這三段往下講" />
    <Col width={730} gap={24}>
      <div style={{ fontSize: 24, fontWeight: 800, color: muted }}>我的設計考量</div>
      {[
        ['原本就有的資安檢查', '把 Token 邊界、檔案上傳與錯誤過濾收斂進共用層，commit 前自動攔截機密與高風險寫法。'],
        ['演講給我的啟發', '把反覆確認的事交給工具，讓工程師有時間判斷修改的影響。'],
        ['我在 IIPS 加入的做法', '讓 AOAI 比對異動和相關程式碼，協助找風險、分析測試失敗原因；自動檢查守紅線，最終由工程師確認放行。'],
      ].map(([heading, body]) => (
        <div key={heading} style={{ borderLeft: '6px solid var(--osd-accent)', background: pinkSoft, padding: '22px 28px' }}>
          <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>{heading}</div>
          <div style={{ fontSize: 26, lineHeight: 1.5 }}>{body}</div>
        </div>
      ))}
    </Col>
    <Col left={930} width={870} gap={12}>
      <div style={{ fontSize: 24, fontWeight: 800, color: muted }}>IIPS 前端實際流程 · develop／release</div>
      <StepRow n="1" when="本機開發" layers={[{ label: '開發指引', color: L4 }]}>
        依資安指引開發，敏感邏輯統一走共用安全層。
      </StepRow>
      <StepRow n="2" when="本機 commit" layers={[{ label: '提交前檢查', color: L2 }]}>
        依暫存檔案類型執行 secretlint 和 ESLint。
      </StepRow>
      <StepRow n="3" when="推送後檢查" layers={[{ label: '自動檢查', color: L2 }]}>
        Sonatype 掃描後跑 lint、型別、機密與資安檢查。release 加跑程式測試。
      </StepRow>
      <StepRow n="4" when="審查與診斷" layers={[{ label: 'AI 輔助', color: L5 }]}>
        develop 用 AI 審查異動。release 對照開發紀錄，測試失敗時由 AI 協助診斷。
      </StepRow>
      <StepRow n="5" when="建置與推送" layers={[{ label: '部署前驗證', color: L3 }]}>
        僅 develop 在推送映像檔前啟動容器，驗證安全標頭。
      </StepRow>
      <StepRow n="6" when="部署後驗證" layers={[{ label: '結果摘要', color: L3 }]}>
        檢查首頁和主程式，彙整結果供工程師確認。
      </StepRow>
    </Col>
    <Footer />
  </div>
);

// 階段卡片（第 5 頁使用）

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

// ── 05 ① 本機開發 ───────────────────────────────────────

const Local: Page = () => (
  <div style={fill}>
    <Header eyebrow="① 本機開發" title="寫程式和 commit 時，先在自己的電腦上擋一次" />
    <FlowTracker active="local" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 280, display: 'flex', gap: 20 }}>
      <PhaseCard n="1" name="AI 寫程式" trigger="提供前端開發時的資安指引">
        <Bullet size={27}>
          規則檔：<Nb>frontend-security.instructions.md</Nb>
        </Bullet>
        <Bullet size={27}>
          依據 <b>OWASP ASVS 5.0</b>（L1＋L2），附規範出處
        </Bullet>
        <Bullet size={27}>
          分類對照 <b>OWASP Top 10:2025</b>
        </Bullet>
        <Bullet size={27}>
          規範 Token 控管、檔案上傳、公式注入與錯誤過濾
        </Bullet>
      </PhaseCard>
      <PhaseArrow />
      <PhaseCard n="2" name="git commit" trigger="commit 時自動檢查（husky＋lint-staged）" highlight>
        <Bullet size={27}>secretlint 掃描疑似金鑰、密碼與 JWT</Bullet>
        <Bullet size={27}>
          <Nb>@fet/frontend-security</Nb> 擋 XSS 與 <Nb>localStorage</Nb>；分層先警告
        </Bullet>
        <Bullet size={27}>檢查回報 error 直接擋下 commit</Bullet>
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
      push 到 develop 或 release 後，<Hi>Pipeline 會強制重跑全套檢查</Hi>，防止本機繞過。
    </Banner>
    <Footer />
  </div>
);

// ── 06 ② AI 審查：AI 怎麼被呼叫 ───────────────────────────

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
    <Header eyebrow="② Pipeline：AI 審查 · AI 怎麼被呼叫" title="建置機器準備審查資料，K8S 裡的 Pod 負責呼叫 AOAI" />
    <FlowTracker active="review" note="develop、release 都會跑" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 14 }}>
      <FlowStep n="1" title="整理要審查的程式" sub="先跑檢查，收集修改內容，依規則遮罩" />
      <FlowArrow />
      <FlowStep n="2" title="打包，放進公司倉庫" sub="打包成映像檔，放到 Harbor（公司放程式包的倉庫）" />
      <FlowArrow />
      <FlowStep n="3" title="在 K8S 裡呼叫 AI" sub="啟動臨時 Pod 執行審查，需要時呼叫 AOAI" />
      <FlowArrow />
      <FlowStep n="4" title="拿回報告" sub="取回報告，結束時清理 Pod 與 Secret" last />
    </div>
    <Col top={440} width={820} gap={12}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>送給 AI 的內容</div>
      <Bullet size={26}>develop 以本次 diff 為主</Bullet>
      <Bullet size={26}>AST 解析 1-hop 正反向依賴，依架構層風險排序</Bullet>
      <Bullet size={26}>控管檔案數與 Token 預算，省略範圍明列給 AI</Bullet>
      <Bullet size={26}>送出前脫敏：遮罩金鑰、Token、IP 與 Email</Bullet>
      <CodeBox label="例：送出前的遮罩" size={20}>
        <Bad>{"- Authorization: Bearer example-token-1234567890"}</Bad>
        <Good>{"+ Authorization: [REDACTED:SECRET] [REDACTED:TOKEN]"}</Good>
      </CodeBox>
    </Col>
    <Col left={1000} top={440} width={800} gap={12}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>安全上的設計</div>
      <Bullet size={26}>
        <b>AOAI 金鑰</b>：stdin 建 K8S Secret 不落地，結束即刪
      </Bullet>
      <Bullet size={26}>
        <b>最小權限映像檔</b>：僅含腳本與脫敏資料，不含完整原始碼
      </Bullet>
      <Bullet size={26}>
        <b>供應鏈鎖定</b>：Harbor 簽章並以 immutable digest 執行
      </Bullet>
      <Bullet size={26}>
        <b>雙層注入防護</b>：Prompt 隔離資料，日誌白名單過濾指令
      </Bullet>
      <Bullet size={26}>
        <b>執行隔離</b>：non-root Pod 限時 10 分鐘，結束自動清理
      </Bullet>
    </Col>
    <Footer />
  </div>
);

// ── 07 ③ 開發與測試環境的分工 ───────────────────────────────

const BranchCard = ({
  branch,
  trigger,
  highlight = false,
  children,
}: {
  branch: string;
  trigger: string;
  highlight?: boolean;
  children: ReactNode;
}) => (
  <div
    style={{
      flex: 1,
      background: highlight ? pinkSoft : panel,
      borderRadius: 'var(--osd-radius)',
      padding: '20px 26px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
      <span style={{ fontSize: 30, fontWeight: 900 }}>{branch}</span>
      <span style={{ fontSize: 22, fontWeight: 700, color: muted }}>{trigger}</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{children}</div>
  </div>
);

// 審查把握度的一列
const StatusRow = ({ label, tone, children }: { label: string; tone: string; children: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 16, alignItems: 'baseline', fontSize: 25, lineHeight: 1.5 }}>
    <span style={{ fontWeight: 900, color: tone }}>{label}</span>
    <span>{children}</span>
  </div>
);

const ReviewAndDeploy: Page = () => (
  <div style={fill}>
    <Header eyebrow="③ Pipeline：開發與測試環境的分工" title="開發環境先找風險，測試環境沒過就擋部署" />
    <FlowTracker active="deploy" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 24 }}>
      <BranchCard branch="開發環境" trigger="develop · 寫完直接 push">
        <Bullet size={26}>AI 跨檔案檢查：資安資料流、功能與共用元件影響</Bullet>
        <Bullet size={26}>每條發現都附程式碼的根據</Bullet>
        <div style={{ background: '#fff', borderRadius: 12, padding: '10px 18px', margin: '2px 0' }}>
          <StatusRow label="已確認" tone={red}>有直接根據</StatusRow>
          <StatusRow label="待確認" tone={amber}>缺上下文或需實測</StatusRow>
          <StatusRow label="建議" tone={muted}>沒有功能錯誤的防禦缺口</StatusRow>
        </div>
        <Bullet size={26}>只提醒，不擋部署</Bullet>
      </BranchCard>
      <BranchCard branch="測試環境" trigger="release" highlight>
        <Bullet size={26}>建置機先用模擬資料跑測試：登入、權限不足、後端出錯</Bullet>
        <Bullet size={26}>有一個失敗就直接擋部署</Bullet>
        <Bullet size={26}>測試失敗時 AOAI 診斷原因，拆分「測試狀況」與「AI 推測」</Bullet>
        <Bullet size={26}>讓工程師更快找到原因</Bullet>
      </BranchCard>
    </div>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 680, display: 'flex', gap: 24 }}>
      <div style={{ flex: 1, padding: '0 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>判定規則</div>
        <DecideRow when="自動檢查沒過" result="直接擋部署" tone={red} />
        <DecideRow when="AI 發現的問題" result="只提醒，不卡部署" tone={amber} />
        <DecideRow when="還沒確認的項目" result="只提醒，不卡部署" tone={amber} />
      </div>
      <div style={{ flex: 1, padding: '0 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>部署後</div>
        <Bullet size={27}>自動檢查首頁與主程式能否正常載入</Bullet>
        <Bullet size={27}>整理成報告</Bullet>
      </div>
    </div>
    <Footer />
  </div>
);

// ── 08–11 Token 驗證案例（證據頁）──────────────────────────

// 截圖的出處：主管可以照建置編號回 Azure DevOps 查
type Evidence = { build: string; commit: string; id: number };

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
    <Header eyebrow="IIPS 前端 · 驗證案例設計" title="驗證案例：移除 Token 網址檢查，比對修正前後的行為" />
    <FlowTracker active="review" note="Token 驗證案例" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 900, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <CodeBox label="共用 API 攔截器（條件簡寫）" size={21}>
        <div style={{ color: '#8a8a8a' }}>// 原本：僅對站內受保護 API 帶入登入 Token</div>
        <Good>{'- if (authStore.accessToken && isProtectedAuthRequest(url)'}</Good>
        <Good>{'-     && !isAbsoluteExternalUrl(url)) {'}</Good>
        <div style={{ color: '#8a8a8a', marginTop: 6 }}>// 驗證案例：拿掉網址條件，已登入就帶 Token</div>
        <Bad>{'+ if (authStore.accessToken) {   ← 缺少網址檢查'}</Bad>
        <div>{"    config.headers.set('Authorization', `Bearer ${token}`)"}</div>
        <div>{'  }'}</div>
      </CodeBox>
      <div style={{ background: panel, borderRadius: 14, padding: '16px 28px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: red }}>風險說明</div>
        <Bullet size={24}>語法、型別、ESLint、secretlint 全部通過，工具看不出來</Bullet>
        <Bullet size={24}>
          打公開的 <Nb>/noauth</Nb> 介面或外部服務時，Token 會外洩被冒用
        </Bullet>
        <Bullet size={24}>驗證全程用假 Token 與模擬請求，不外送真實憑證</Bullet>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1080, right: PAD, top: 262, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>從修改到驗證</div>
      <DemoStep n="1" what="建立驗證案例" tone={amber} result="拿掉網址條件，只要已登入就帶 Token" />
      <DemoStep n="2" what="推 develop，看 AI 預警" tone={amber} result="AI 提醒有外洩風險，先不修" />
      <DemoStep n="3" what="直接上 release，測試擋下" tone={red} result="公開介面也帶了 Token，由 AI 診斷原因" />
      <DemoStep n="4" what="修好並登記" tone={green} result="恢復網址條件，登記為已修正" />
      <DemoStep n="5" what="重跑 release，放行部署" tone={green} result="測試全部通過，網站檢查正常" />
    </div>
    <Banner top={872}>
      從 <Hi>develop 提醒</Hi>、release 測試阻擋，到修正後部署，對照三份 Azure Pipeline 紀錄。
    </Banner>
    <Footer />
  </div>
);

// ── Azure DevOps 報告摘要 ──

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
  label,
}: {
  n: 1 | 2 | 3;
  phase: '開發' | '測試' | '部署';
  stage: Stage;
  title: string;
  label: string;
  quote: ReactNode;
  points: { lead: string; text: ReactNode }[];
  source: Evidence;
}) => (
  <div style={fill}>
    <Header eyebrow={`Token 驗證案例 ${n}/3 · ${phase}`} title={title} />
    <FlowTracker active={stage} note="Token 驗證案例" />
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
        <div style={{ fontSize: 20, fontWeight: 800, color: muted, letterSpacing: '0.06em' }}>Azure DevOps · 原始建置</div>
        <div style={{ fontFamily: mono, fontSize: 22, fontWeight: 700 }}>{source.build}</div>
        <div>
          <a href={`https://dev.azure.com/FET-IDTT/prod-iips/_build/results?buildId=${source.id}&view=results`} target="_blank" rel="noopener noreferrer" style={{ color: '#234980', fontSize: 22, fontWeight: 700 }}>開啟建置摘要與報告 ↗</a>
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
      Azure DevOps · service-iips-frontend · #{source.id} · commit {source.commit} · ai-code-review / report.md
    </Source>
    <Footer />
  </div>
);

const EvidenceDev: Page = () => (
  <QuotePage
    n={1}
    phase="開發"
    stage="review"
    title="develop 審查指出 Token 風險，外部呼叫情境待確認"
    label="Azure Pipeline · AI 審查報告與部署後日誌摘要"
    quote={
      <>
        <RLine head="AI 審查發現 2 項問題，請人工確認" />
        <RLine><Badge n="1" />外部請求也會收到登入權杖（待確認）</RLine>
        <RLine><RCode>src/api/axios/axiosIns.ts:103</RCode></RLine>
        <RLine>有權杖就加上 Bearer。若透過同一個實例呼叫第三方服務，登入權杖可能被送到外部。</RLine>
        <RLine head="判斷依據">　送審內容沒有列出實際呼叫外部服務的位置。</RLine>
        <RLine><Badge n="2" />STAGE 資安閘道移除開放式重新導向掃描（建議）</RLine>
        <RLine><RCode>scripts/ai-review/run-stage-tests.mjs:50</RCode></RLine>
      </>
    }
    points={[
      { lead: '精準且克制', text: '點出 axiosIns.ts:103 風險，因未見外部呼叫端，老實標「待確認」不誇大。' },
      { lead: '不擋開發節奏', text: '只提醒不阻擋 DEV 部署，降低工程師摩擦。' },
      { lead: '跨分支追蹤', text: '建立問題指紋，推上 release 若未結案會持續告警。' },
    ]}
    source={{ build: 'develop_20261218.4', id: 239199, commit: '8af2f71e' }}
  />
);

const EvidenceTest: Page = () => (
  <QuotePage
    n={2}
    phase="測試"
    stage="review"
    title="release 有 1 項測試失敗，Pipeline 擋下 STAGE 部署"
    label="Azure Pipeline · release 程式測試與 AOAI 診斷摘要"
    quote={
      <>
        <RLine><Badge n="1" />API 整合與錯誤處理測試　通過 3 項，失敗 1 項</RLine>
        <RLine><RCode>scripts/stage-tests/api-integration.test.mjs</RCode></RLine>
        <RLine>預期沒有 Authorization，實際讀到 <RCode>Bearer [REDACTED:TOKEN]</RCode>。</RLine>
        <RLine><Badge n="2" />develop 追蹤　外部請求也會收到登入權杖，仍未解決。</RLine>
        <RLine><Badge n="3" />AOAI 推測　攔截器移除了網址條件，只要有權杖就會加上 Bearer。建議先檢查 <RCode>axiosIns.ts</RCode>。</RLine>
      </>
    }
    points={[
      { lead: '測試證據', text: '建置機器用模擬資料實測，並自動遮罩錯誤內的 Token。' },
      { lead: '阻擋依據', text: '由確定性測試直接擋下，AOAI 診斷加速鎖定根因。' },
      { lead: 'Pipeline 結果', text: '審查階段失敗，後續建置、推映像檔與部署 STAGE 全跳過。' },
    ]}
    source={{ build: 'release_20261218.2', id: 239204, commit: '2256371e' }}
  />
);

const EvidenceDeploy: Page = () => (
  <QuotePage
    n={3}
    phase="部署"
    stage="deploy"
    title="修正後測試全部通過，STAGE 部署與網站檢查成功"
    label="Azure Pipeline · release 審查報告與 postDeployCheck 日誌摘要"
    quote={
      <>
        <RLine><Badge n="1" />部署後驗證　首頁與主程式都回傳 HTTP 200</RLine>
        <RLine><RCode>/assets/index-DliBHNHC.js</RCode></RLine>
        <RLine><Badge n="2" />程式測試　全部通過</RLine>
        <RLine>API 整合與錯誤處理測試　4／4 通過</RLine>
        <RLine><Badge n="3" />develop 追蹤　1 項已修正、1 項核准例外、1 項尚待確認</RLine>
        <RLine>已修正　外部請求也會收到登入權杖　<RCode>axiosIns.ts:103</RCode></RLine>
      </>
    }
    points={[
      { lead: '修正與閉環', text: '恢復網址檢查並在 triage-decisions.json 登記結案。' },
      { lead: '低風險不擋', text: '另筆低風險待確認項目留痕提醒，不干擾正常上線。' },
      { lead: '部署後驗證', text: 'STAGE 首頁與主程式皆回傳 HTTP 200，結果與審查彙整。' },
    ]}
    source={{ build: 'release_20261218.3', id: 239206, commit: '621919cd' }}
  />
);

// ── 12 總結 ─────────────────────────────────────────────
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
      <SummaryRow n="1" name="開發">develop 跨檔案審查異動，附證據標示把握度</SummaryRow>
      <SummaryRow n="2" name="測試">release 程式測試守紅線，失敗時 AI 協助診斷與追蹤</SummaryRow>
      <SummaryRow n="3" name="部署">固定規則守住自動閘道，部署後驗證並交由工程師確認</SummaryRow>
    </div>
    <Banner top={810}>
      <Hi>固定規則負責把關，AI 負責跨檔案風險偵測與診斷，最終由工程師拍板。</Hi>
    </Banner>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: '把 AOAI 接進 Pipeline：IIPS 的 AI Code Review Agent',
  createdAt: '2026-12-14T07:06:10.225Z',
};

export default [
  Cover,
  Talk,
  Pyramid,
  Mvp,
  Local,
  AiCall,
  ReviewAndDeploy,
  DemoSetup,
  EvidenceDev,
  EvidenceTest,
  EvidenceDeploy,
  Takeaways,
] satisfies Page[];

// 演講者講稿（約 17～19 分鐘，順讀不斷節奏，兼顧非工程師好懂與工程專業度）
export const notes: (string | undefined)[] = [
  // 01 封面
  `大家好，我是 Ken。今天分享我在 IIPS 前端做的 AI Code Review Agent：把公司內部的 Azure OpenAI，也就是 AOAI，接進 Azure Pipeline，涵蓋開發、測試到部署。

這套設計有一個核心原則：把「找風險」和「決定能不能上線」拆開。AI 負責幫忙找出潛在問題跟排查方向；真正決定版本能不能放行的，依然是明確的自動檢查、程式測試，以及工程師的人為確認。

今天會照右邊四個段落講：先從一場很有啟發的演講切入，講五層防線的觀念；接著照實際流程走一遍，從本機開發、AI 審查到部署；然後用一個真實的「登入 Token」案例，帶大家看三次 Azure Pipeline 的執行紀錄；最後做個總結。`,

  // 02 演講
  `現在用 AI 寫程式越來越快、現在一個需求可能會改單一或是很多的檔案，單靠自己 trace code 很容易漏看；但如果把檢查全交給 AI，AI 自己也有機會看錯，那我們要看一下怎麼處理這問題怎麼跟 AI 協作？

那在把 AOAI 接進 Pipeline 之前，我從今年 AI Engineer 的 YT 一場演講——All Code Is Slop, Except Mine

講者 Lauren Tan 在 SpaceXSI 負責開發 Grokbot——這裡的 SI 是 Super Intelligence、超級智慧的意思，也就是原本馬斯克的 xAI 併入 SpaceX 後改名的部門。她的團隊靠這套「把關分層」原則，在單月破萬個 PR 的高產量下，還能把回滾率穩定壓在約百分之零點五。接下來我直接用她的五層防線，畫出 IIPS 裡工具跟 AI 的邊界。

那我是借用了一個的觀念。那場演講主要是在講大規模的 AI 開發，但我直接取用其中一點來設計成這個審查機制：就是把確定性檢查寫成保底的審查機制，AI 只補工具看不到的盲區。

對應到我們專案就是分三個方向：
第一，確定性檢查優先，把用共用層、ESlint 跟測試明確判定的問題，全部交給工具守住紅線，不讓 AI 用猜的；
第二，AI 專門補盲區，把 AOAI 留在靜態工具看不到的跨檔案影響、語意風險跟測試失敗診斷；
第三，把人為確認放到最後，就算一人開發也能靠工具加 AI 當第二雙眼先過濾雜訊，最後由工程師做最決策。`,

  // 03 五層防線
  `這張倒三角是從她演講裡看到的然後我借用這個觀念，我拿它來切出 IIPS 裡「工具」跟「AI」的分工。左邊的「成本低到高」，意思是每次改程式、防同一個錯要花多少力氣：越上面寫好一次，之後寫程式、commit 或跑 Pipeline，工具就會自動防呆或報錯攔下來，幾乎零人力；越下面每次改程式都要人或 AI 重新看一遍，不只花時間，也還是會漏看。所以我們希望越多問題擋在上面越好

第一層是「程式碼本身」，意思是在設計上，把最容易出錯的地方收斂成共用入口，讓AI在執行就做對。在 IIPS 裡，呼叫後端 API 都會經過共用層：登入 Token 只會送給站內受保護的服務，不會外洩到外部；後端發生異常時，也會把系統內部的錯誤細節過濾掉，不會直接顯示給使用者看。報表的匯入和匯出也有共用的安全模組。匯入時，會檢查檔案是不是偽造格式，而且只讀文字、不執行內容；匯出時，會把可能被 Excel 當成公式的內容，轉成純文字。例如說，如果有人故意在備註欄填一段公式，然後使用者在匯出報表打開後，那一格可能變成釣魚連結，一點下去，報表裡的資料就會被帶出去。所以在匯出時就先處理掉

第二層是「靜態分析」，網站還不用跑起來，工具直接掃描程式碼就能抓錯。我們就是把常見的高風險寫法做成共用的資安規則，像是可能讓外部塞入惡意腳本的寫法、或是把敏感資料長期留在瀏覽器裡的做法，只要一寫到或是偵測到就直接報錯擋下。

第三層是「執行期驗證」，有些設定只看程式碼看不準，必須把打包好的網站真的跑起來實測。以 IIPS 的開發環境作為例子的話就是每次打包完，Pipeline 會先在建置機器上，用 Docker 把網站暫時跑起來，這時候還沒部署到 K8S。接著實際連線檢查：確認 CSP 這類安全標頭都有送出，用來防範惡意腳本，確認沒問題後才會推送映像檔、往下部署。

第四層是「文字規則」，像是 AGENTS.md、skills 這類寫給 AI 看的規則檔。在 IIPS，我是依照VUE官方文件跟 OWASP 的資安標準，整理出一份前端資安規則，讓 AI 寫程式前先走對方向。

第五層人工審查成本最高。每次糾正 AI，先想能不能升級成確定性的檢查，而不是 AI 犯錯時，只在 AGENTS.md、skills 裡面多寫說「以後不要這樣做」。前三層擋得住的都交給工具，剩下工具看不到的跨檔案語意風險與失敗診斷，就第五層由 AOAI 輔助工程師確認

OWASP Open Worldwide Application Security Project 是推廣軟體安全的國際非營利組織，免費公開各種資安標準和指南，也是國際上很有公信力的資安組織
ASVS Application Security Verification Standard 是他們出的應用程式安全驗證標準，等於一份有編號的檢查清單。我們的前端資安規則就是對照它的 L1 和 L2 整理的。`,

  // 04 從既有資安檢查延伸到 AI Review
  `這一頁把剛才的成本分層，轉換成 IIPS 在 develop 和 release 上實際跑的執行順序。

左邊是設計規範：原本已經把 Token 邊界、檔案上傳與錯誤過濾集中到共用層，也在 COMMIT 前做機密與危險語法攔截；那我是在既有防線上加上 AOAI，讓它在 develop 幫我看跨檔案風險，在 release 測試失敗時幫忙找原因。至於 Pipeline 要不要自動擋下部署，完全交給確定性標準的程式來決定——不論 develop 還是 release，只要沒過就直接擋下；AI 只做提醒與診斷、不會單憑 AI 的判斷就擋住部署，最終確認要不要放行的還是由工程師決定。

右邊是完整流程：第一步就是依照 local 的資安規則來開發；第二步提交前跑 secretlint 與 ESLint；第三步 push 上去後，Pipeline 先跑公司既有的 Sonatype，再重跑全套自動檢查，release 還會加跑程式測試；第四步進到 AI 審查跟失敗診斷——在 release 就算測試失敗，系統也會先讓 AI 把原因分析完把報告產出來後，最後才依測試失敗結果擋下部署；第五步就是推送映像檔前先啟動容器驗證安全標頭；最後第六步部署完成後檢查彙整摘要給工程師確認。

接下來我就照最上方「本機開發、AI 審查、部署」這三段展開說明。`,

  // 05 ① 本機開發
  `第一段是 local 開發，問題在自己電腦上就解決，成本最低。

左邊是 AI 寫程式階段套用的資安規則檔。它是對標國際資安標準 OWASP Top 10 跟 Vue 官方文件，涵蓋下面六大類，從 Token 控管、檔案上傳、excel 公式注入到錯誤過濾都納入規範。

右邊是 commit 階段，在電腦上在 COMMIT 前會自動檢查，每次存進版控都會跑兩個工具：secretlint 掃描誤寫進程式的金鑰、密碼；ESLint 則載入跨專案共用的資安規則，擋下高風險網頁寫法與不安全的瀏覽器儲存。

但即使本機的檢查還是有可能被跳過，所以只要一 push 上去，Pipeline 一定會強制再重跑一次全套檢查。`,

  // 06 ② AI 審查：AI 怎麼被呼叫
  `推上程式碼後進入第二段：Pipeline 裡的 AI 審查。實作上第一個要處理的是企業內網隔離。

公司的 AOAI 有限制，只有內部的 K8S 連得到，但 Pipeline 的建置機器連不到。所以我把它拆成四步。第一步，建置機器先跑自動檢查，再整理這次改了哪些程式，把敏感資料遮掉。第二步，把整理好的內容打包，放到公司內部的 Harbor 倉庫。第三步，在 K8S 裡開一個臨時環境，把這包拿來跑，由它去問 AOAI。第四步，拿回報告，然後馬上把臨時環境刪掉。

左半邊是送給 AI 的內容。主要是這次改了哪些程式，但只看改的那幾行不夠，所以程式會自動找出「這個檔案用到誰」跟「誰用到這個檔案」，一起送給 AI 看。送的量有上限，如果有檔案放不下，會直接告訴 AI 哪些沒送，避免它資訊不足還亂猜。送出前也會先把金鑰、Token、IP 跟 Email 都遮掉。

右半邊是安全上的設計，主要是兩件事。第一是用完就刪，AOAI 金鑰跟臨時環境，跑完就馬上刪除。第二是防止有人在程式碼裡面藏指令，AI 只負責檢查程式碼，不會照裡面寫的去做；Pipeline 也只接受警告跟錯誤訊息，其他指令一律不執行。`,

  // 07 ③ 開發與測試環境的分工
  `這是開發跟測試環境的分工

左邊是 local 端寫完就直接 push 上去，AI 幫我做跨檔案檢查，專注在資安資料流、功能跟共用元件影響。每條發現都會附程式碼的根據——如果有直接根據的就是「已確認」、缺上下文或需實測就是「待確認」、沒有功能錯誤的防禦缺口就寫「建議」；只提醒不擋部署。

右邊是進入測試環境，建置機先用模擬資料跑測試，看一下在登入、權限不足、後端出錯這些情況，看程式的反應對不對。只要有一個失敗就直接擋部署。測試失敗時 AOAI 會去診斷原因，然後拆分「測試狀況」跟「AI 推測」，讓工程師更快地找到原因。

下面三列就是判定規則：有確定性的自動檢查，沒過直接擋；AI 發現的問題跟未確認項目只提醒、不卡部署

部署完之後，Pipeline 會自動檢查首頁跟主程式能否正常載入然後整理成報告`,

  // 08 驗證案例設計
  `講完架構，接下來看一個在 Azure DevOps 完整跑完的真實案例，驗證同一個風險怎麼走完三個階段。

在剛才提到的共用 API 攔截器。綠色是原本的條件：要有登入 Token、目標是站內 /auth/ 路徑、且不是外部網址，才會自動在請求的 Authorization 欄位帶上登入 Token。我刻意把後兩個網址條件拿掉，改成紅色這行：只要已登入，打哪個網址都帶 Token。

這類問題正好踩在靜態工具盲區——語法、型別、ESLint、secretlint 全部綠燈通過；只點一般登入後的頁面也完全看不出異狀。但只要有任何地方透過它打公開的 /noauth 介面或外部第三方服務，登入 Token 就會外洩被冒用。

右邊一到五是完整實測流程：先推 develop 看 AI 預警，不修直接上 release 看測試擋下並由 AI 診斷，最後修好登記再重跑放行。我們直接看三份真實報告。`,

  // 09 Token 案例與測試紀錄：開發
  `看報告第一點，靜態工具全部都放行，但 AI 有抓到問題，位置就在剛才那個共用 API 攔截器。它指出現在只要有登入 Token 就會自動帶上，如果透過它去呼叫第三方服務，Token 就可能被送到外部。

再看下面的判斷依據，AI 有寫明，送審的內容裡沒有看到實際呼叫外部服務的地方，所以它標的是「待確認」，而不是直接說已經外洩。證據不夠，AI 就會直接講明，接下來交給工程師判斷。`,

  // 10 Token 案例與測試紀錄：測試
  `接著我刻意不修，直接把同一個版本推上 release。

看報告第一點，4 項 API 測試有 1 項失敗。登入、忘記密碼這類公開 API 本來就不需要 Token，結果卻帶了，代表網址檢查失效。如果呼叫的是外部網站，Token 也會一起送出去，別人就能冒充使用者。這種問題畫面上看不出來，是測試才抓到的。

第二點，剛才在 develop 發現的問題，系統有繼續追蹤，標示「仍未解決」。第三點是 AI 的推測，它判斷是攔截器的網址條件被拿掉了，工程師就知道要從哪裡開始查。

最後擋下部署的是失敗的測試，不是 AI，所以有問題的版本不會上到 STAGE。`,

  // 11 Token 案例與測試紀錄：部署
  `最後我把網址條件補回來，登記為已修正，再重跑一次 release。

看報告第一點，這次有成功部署到 STAGE，部署完也有自動檢查，首頁跟主程式都能正常載入。

第二點，能夠部署是因為程式測試全部通過，剛才失敗的那項 API 測試也過了。

再看第三點，剛才的 Token 問題已經變成「已修正」。另外還有一項是人工確認過的例外，以及一項低風險的問題還沒確認。這種低風險的項目不會擋部署，但會一直留在報告上提醒，不會因為上版就被忘記。`,

  // 12 總結
  `最後做個總結。我在 IIPS 做的，不只是接上一個 AI 模型，而是讓 AI 從「幫忙寫程式」，延伸到「幫忙把關」。

開發的時候，AI 會跨檔案檢查這次的修改，每個問題都附上證據，也會標示有多少把握。測試的時候，由程式測試守住紅線，沒過就不能部署，失敗時 AI 再幫忙找原因、繼續追蹤還沒處理的問題。部署的時候，能不能放行是看固定的規則，部署完會自動檢查網站，再把結果交給工程師確認。

希望大家帶走最下面這句話：固定規則負責把關，AI 負責找風險跟協助診斷，最後由工程師決定。能標準化的就交給工具，工程師就可以把時間留給真正需要判斷的地方。

以上是我今天的分享，謝謝大家！`,
];
