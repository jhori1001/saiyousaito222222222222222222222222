import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import lines from './lines.json';

export const FPS = 30;
const LEAD = 3; // frames before first line
const GAP = 5; // frames between lines
const TAIL = 30;

const starts: number[] = [];
let cur = LEAD;
for (const l of lines) {
  starts.push(cur);
  cur += Math.ceil(l.sec * FPS) + GAP;
}
export const totalFrames = cur + TAIL;
const len = (i: number) => (i + 1 < starts.length ? starts[i + 1] : totalFrames) - starts[i];

const C = {
  bg: '#f6f1e7', green: '#3f6f55', deep: '#24402f', pink: '#e98a8a', rose: '#c65d5d',
  card: '#ffffff', ink: '#2c2a26', sub: '#7a7266', mint: '#dfeee3',
};
const font = '"Zen Maru Gothic", sans-serif';

const pop = (frame: number, fps: number, delay = 0) =>
  spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 170, mass: 0.7}});

/* ---------- common parts ---------- */

const Caption: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps);
  const out = interpolate(f, [dur - 5, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // highlight 「」 segments
  const parts = text.split(/(「[^」]*」)/);
  return (
    <div style={{position: 'absolute', left: 70, right: 150, top: 1170, display: 'flex', justifyContent: 'center',
      opacity: out, transform: `translateY(${(1 - s) * 30}px) scale(${0.94 + s * 0.06})`}}>
      <div style={{background: 'rgba(255,255,255,0.94)', borderRadius: 28, padding: '26px 34px',
        boxShadow: '0 10px 30px rgba(40,50,40,0.18)', fontFamily: font, fontWeight: 700, fontSize: 54,
        lineHeight: 1.45, color: C.ink, textAlign: 'center', wordBreak: 'auto-phrase' as any, textWrap: 'balance' as any, borderBottom: `8px solid ${C.green}`}}>
        {parts.map((p, i) => p.startsWith('「')
          ? <span key={i} style={{color: C.rose}}>{p}</span>
          : <span key={i}>{p}</span>)}
      </div>
    </div>
  );
};

const Header: React.FC = () => {
  const f = useCurrentFrame();
  const p = f / totalFrames;
  return (
    <>
      <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${p * 100}%`, background: C.pink}} />
      <div style={{position: 'absolute', top: 120, left: 70, fontFamily: font, fontWeight: 700, fontSize: 34,
        color: C.green, letterSpacing: 2, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 10, height: 40, background: C.green, borderRadius: 4}} />恋のタイプ分析室
      </div>
      <div style={{position: 'absolute', top: 172, left: 94, fontFamily: font, fontWeight: 500, fontSize: 24, color: C.sub}}>
        ※非公式の独自考察です（公式とは無関係）
      </div>
    </>
  );
};

const Bg: React.FC<{night?: number}> = ({night = 0}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, #eaf2ea 100%)`}}>
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#2d3550 0%,#58607f 100%)', opacity: night}} />
  </AbsoluteFill>
);

const Chara: React.FC<{size?: number; top?: number; dim?: number}> = ({size = 760, top = 260, dim = 0}) => {
  const f = useCurrentFrame();
  const z = 1 + f * 0.0006;
  return (
    <div style={{position: 'absolute', top, left: (1080 - size) / 2, width: size, height: size * 1.1, borderRadius: 60,
      overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.25)'}}>
      <Img src={staticFile('img/chara.png')} style={{width: '100%', height: '100%', objectFit: 'cover',
        transform: `scale(${z})`, filter: `brightness(${1 - dim})`}} />
    </div>
  );
};

const Bubble: React.FC<{text: string; side: 'l' | 'r'; delay: number; color?: string}> = ({text, side, delay, color}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps, delay);
  return (
    <div style={{display: 'flex', justifyContent: side === 'r' ? 'flex-end' : 'flex-start', margin: '18px 0',
      opacity: Math.min(1, s * 1.5), transform: `scale(${s})`, transformOrigin: side === 'r' ? 'right' : 'left'}}>
      <div style={{background: color ?? (side === 'r' ? '#8de08a' : '#fff'), padding: '22px 30px', borderRadius: 34,
        fontFamily: font, fontWeight: 700, fontSize: 44, color: C.ink, maxWidth: 680,
        boxShadow: '0 6px 16px rgba(0,0,0,0.12)'}}>{text}</div>
    </div>
  );
};

const Tag: React.FC<{text: string; color?: string; delay?: number}> = ({text, color = C.green, delay = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps, delay);
  return (
    <div style={{display: 'inline-block', background: color, color: '#fff', fontFamily: font, fontWeight: 900,
      fontSize: 44, padding: '14px 34px', borderRadius: 999, transform: `scale(${s})`}}>{text}</div>
  );
};

/* ---------- scenes ---------- */

const S0: React.FC = () => { // 夜、疲れ
  const f = useCurrentFrame();
  const night = interpolate(f, [0, 30], [0, 0.55], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Bg night={night} />
      <Chara dim={night * 0.35} />
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        fontSize: 64, color: '#fff', textShadow: '0 4px 14px rgba(0,0,0,0.5)',
        opacity: interpolate(f, [10, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        …どっと疲れた
      </div>
    </AbsoluteFill>
  );
};

const S1: React.FC = () => (
  <AbsoluteFill>
    <Bg night={0.55} />
    <div style={{position: 'absolute', top: 300, left: 110, right: 110, background: '#a9bfd6', borderRadius: 50,
      padding: '50px 40px', height: 760, boxShadow: '0 20px 50px rgba(0,0,0,0.3)'}}>
      <div style={{fontFamily: font, fontWeight: 700, fontSize: 34, color: '#334', textAlign: 'center', marginBottom: 30}}>好きな人 💭</div>
      <Bubble text="今日も楽しかった！😆" side="r" delay={6} />
      <Bubble text="（ほんとは少し話を聞いてほしい…）" side="r" delay={50} color="rgba(255,255,255,0.55)" />
      <Bubble text="（でも面倒って思われたくない）" side="r" delay={85} color="rgba(255,255,255,0.55)" />
    </div>
  </AbsoluteFill>
);

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f + 8, fps, config: {damping: 12, stiffness: 200}});
  const s2 = pop(f, fps, 14);
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        color: C.deep, transform: `scale(${s})`}}>
        <div style={{fontSize: 130, lineHeight: 1.1}}>ENFP<span style={{color: C.pink}}>×</span></div>
        <div style={{fontSize: 130, lineHeight: 1.15}}>隠れベイビー</div>
        <div style={{display: 'inline-block', marginTop: 26, fontSize: 92, color: '#fff', background: C.rose,
          padding: '6px 40px', borderRadius: 24}}>の恋愛特徴</div>
      </div>
      <div style={{position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center',
        transform: `scale(${s2})`}}>
        <div style={{width: 340, height: 340, borderRadius: 999, overflow: 'hidden', border: '8px solid #fff',
          boxShadow: '0 10px 26px rgba(0,0,0,0.2)'}}>
          <Img src={staticFile('img/chara.png')} style={{width: '100%', height: '125%', objectFit: 'cover', objectPosition: 'top'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Compare: React.FC = () => { // 明るさ ≠ 余裕
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = pop(f, fps, 2), b = pop(f, fps, 22);
  const box = (t: string, sub: string, col: string, s: number) => (
    <div style={{width: 380, height: 380, borderRadius: 40, background: '#fff', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
      borderTop: `14px solid ${col}`}}>
      <div style={{fontSize: 120}}>{sub}</div>
      <div style={{fontFamily: font, fontWeight: 900, fontSize: 58, color: col}}>{t}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 400, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30}}>
        {box('人前の明るさ', '😄', C.green, a)}
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 110, color: C.rose, opacity: b}}>≠</div>
        {box('心の余裕', '🫠', C.rose, b)}
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{no: string; title: string; children: React.ReactNode}> = ({no, title, children}) => (
  <AbsoluteFill>
    <Bg />
    <div style={{position: 'absolute', top: 290, left: 90, display: 'flex', alignItems: 'center', gap: 20}}>
      <Tag text={no} color={C.pink} />
      <div style={{fontFamily: font, fontWeight: 900, fontSize: 60, color: C.deep}}>{title}</div>
    </div>
    <div style={{position: 'absolute', top: 430, left: 90, right: 90}}>{children}</div>
  </AbsoluteFill>
);

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = ['13:00 ランチ', '15:00 買い物', '18:00 カフェ', '20:00 夜ごはん'];
  return (
    <Scene no="あるある①" title="無理に元気役">
      <div style={{background: '#fff', borderRadius: 40, padding: 40, boxShadow: '0 12px 30px rgba(0,0,0,0.12)'}}>
        <div style={{fontFamily: font, fontWeight: 700, fontSize: 40, color: C.sub, marginBottom: 20}}>📅 デートの日（ほんとは疲れてる）</div>
        {items.map((t, i) => {
          const s = pop(f, fps, 4 + i * 9);
          return <div key={t} style={{fontFamily: font, fontWeight: 700, fontSize: 50, color: C.ink, padding: '14px 0',
            borderBottom: '2px dashed #ddd', opacity: s, transform: `translateX(${(1 - s) * 60}px)`}}>{t}</div>;
        })}
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 46, color: C.rose, marginTop: 24, opacity: pop(f, fps, 45)}}>
          → 体力ゲージ 残り10%…🔋
        </div>
      </div>
    </Scene>
  );
};

const S5: React.FC = () => (
  <Scene no="あるある②" title="すれ違い">
    <div style={{background: '#a9bfd6', borderRadius: 40, padding: '30px 34px', boxShadow: '0 12px 30px rgba(0,0,0,0.15)'}}>
      <Bubble text="ちょっと疲れちゃった…" side="r" delay={4} />
      <Bubble text="じゃあカラオケ行こ！🎤" side="l" delay={28} />
      <Bubble text="週末は海もどう？🏖" side="l" delay={45} />
      <Bubble text="新しいカフェもあるよ！" side="l" delay={62} />
    </div>
  </Scene>
);

const S6: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900}}>
        <div style={{fontSize: 80, color: C.green, transform: `scale(${pop(f, fps, 0)})`}}>善意の励まし</div>
        <div style={{fontSize: 110, color: C.rose, margin: '20px 0', opacity: pop(f, fps, 14)}}>≠</div>
        <div style={{fontSize: 80, color: C.deep, transform: `scale(${pop(f, fps, 24)})`}}>欲しかった支え</div>
      </div>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const shake = Math.sin(f * 0.6) * interpolate(f, [30, 50], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        transform: `scale(${pop(f, fps)}) rotate(${shake * 0.3}deg)`}}>
        <div style={{fontSize: 200}}>🤔</div>
        <div style={{fontSize: 84, color: C.deep, lineHeight: 1.35}}>重いと思われずに<br /><span style={{color: C.rose}}>頼る</span>には？</div>
      </div>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const strike = interpolate(f, [14, 26], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const chips = ['聞いてほしい', '一緒に考えたい', '休みたい'];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900}}>
        <div style={{display: 'inline-block', position: 'relative', fontSize: 64, color: C.sub, opacity: pop(f, fps, 0)}}>
          会う？ 会わない？
          <div style={{position: 'absolute', left: 0, top: '50%', height: 10, width: `${strike}%`, background: C.rose, borderRadius: 5}} />
        </div>
        <div style={{fontSize: 60, color: C.green, marginTop: 40, opacity: pop(f, fps, 28)}}>じゃなくて</div>
        <div style={{display: 'inline-block', marginTop: 24, fontSize: 104, color: '#fff', background: C.rose,
          padding: '12px 44px', borderRadius: 30, transform: `scale(${pop(f, fps, 38)})`}}>支えの種類</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginTop: 50}}>
          {chips.map((c, i) => (
            <div key={c} style={{fontSize: 40, background: '#fff', color: C.deep, padding: '18px 26px', borderRadius: 999,
              border: `4px solid ${C.green}`, transform: `scale(${pop(f, fps, 55 + i * 6)})`}}>{c}</div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Locked: React.FC<{src: string; label: React.ReactNode; x: number; delay: number; rot: number}> = ({src, label, x, delay, rot}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps, delay);
  return (
    <div style={{position: 'absolute', top: 290, left: x, width: 440, height: 640, borderRadius: 34, overflow: 'hidden',
      transform: `translateY(${(1 - s) * 200}px) rotate(${rot}deg)`, opacity: s, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', background: '#fff'}}>
      <Img src={staticFile(src)} style={{width: '100%', objectFit: 'cover', objectPosition: 'top', filter: 'blur(9px)'}} />
      <AbsoluteFill style={{background: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontSize: 110}}>🔒</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 52, color: C.deep, background: '#fff', padding: '10px 26px',
          borderRadius: 20, textAlign: 'center', lineHeight: 1.25}}>{label}</div>
      </AbsoluteFill>
    </div>
  );
};

const Choose: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = [['👂', '聞いてほしい'], ['🤝', '一緒に考えたい'], ['🛌', '休みたい']];
  return (
    <Scene no="POINT" title="支えの種類を選ぶ">
      {items.map(([ic, t], i) => {
        const s = pop(f, fps, 2 + i * 22);
        return (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 30, background: '#fff', borderRadius: 34,
            padding: '26px 40px', marginBottom: 26, boxShadow: '0 10px 24px rgba(0,0,0,0.1)', borderLeft: `14px solid ${C.green}`,
            opacity: s, transform: `translateX(${(1 - s) * 80}px)`}}>
            <div style={{fontSize: 90}}>{ic}</div>
            <div style={{fontFamily: font, fontWeight: 900, fontSize: 62, color: C.deep}}>{t}</div>
          </div>
        );
      })}
    </Scene>
  );
};

const LineOK: React.FC<{ng?: boolean}> = ({ng}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Scene no="LINE例" title="本音を少しだけ">
      <div style={{background: '#a9bfd6', borderRadius: 40, padding: '30px 34px', boxShadow: '0 12px 30px rgba(0,0,0,0.15)'}}>
        <Bubble text="今日は笑いすぎた！😂" side="r" delay={ng ? -30 : 20} />
        <Bubble text="でも帰ってきたら急に疲れちゃった。少しだけ聞いてもらえる？" side="r" delay={ng ? -30 : 50} />
      </div>
      {ng && (
        <div style={{marginTop: 30, display: 'flex', gap: 20, alignItems: 'center', opacity: pop(f, fps, 6)}}>
          <div style={{fontFamily: font, fontWeight: 900, fontSize: 46, color: '#fff', background: C.rose, borderRadius: 20,
            padding: '8px 22px'}}>NG</div>
          <div style={{fontFamily: font, fontWeight: 700, fontSize: 40, color: C.ink}}>「楽しかったから悩みなんてないよ」</div>
        </div>
      )}
    </Scene>
  );
};

const Timer: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const prog = interpolate(f, [10, 100], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const r = 190, c = 2 * Math.PI * r;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 300, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, fps)})`}}>
        <svg width={460} height={460}>
          <circle cx={230} cy={230} r={r} fill="#fff" stroke={C.mint} strokeWidth={30} />
          <circle cx={230} cy={230} r={r} fill="none" stroke={C.green} strokeWidth={30} strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c * (1 - prog)} transform="rotate(-90 230 230)" />
        </svg>
        <div style={{position: 'absolute', top: 150, fontFamily: font, fontWeight: 900, fontSize: 120, color: C.deep}}>10<span style={{fontSize: 60}}>分</span></div>
      </div>
      <div style={{position: 'absolute', top: 830, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: 64,
        color: C.rose, transform: `scale(${pop(f, fps, 18)})`}}>「10分だけ聞いて」でOK</div>
    </AbsoluteFill>
  );
};

const Partner: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Scene no="相手側" title="励ます前に">
      <div style={{background: '#a9bfd6', borderRadius: 40, padding: '30px 34px', boxShadow: '0 12px 30px rgba(0,0,0,0.15)'}}>
        <Bubble text="ちょっと疲れちゃった…" side="r" delay={0} />
        <Bubble text="お疲れさま。話す？それとも今日は休む？☕" side="l" delay={26} />
      </div>
      <div style={{marginTop: 34, textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: 56, color: C.green,
        transform: `scale(${pop(f, fps, 60)})`}}>✓ 選んでもらうだけで安心</div>
    </Scene>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bob = Math.sin(f / 4) * 12;
  return (
    <AbsoluteFill>
      <Bg />
      <Locked src="img/roadmap.png" label={<>5ステップ</>} x={60} delay={2} rot={-4} />
      <Locked src="img/line.png" label={<>LINE例<br />10場面</>} x={560} delay={16} rot={4} />
      <div style={{position: 'absolute', top: 990, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, lineHeight: 1.3,
        fontSize: 54, color: C.deep, transform: `scale(${pop(f, fps, 40)})`}}>
        さらに詳しく知りたい人は<br /><span style={{color: C.rose}}>プロフのリンク</span>から
        <span style={{display: 'inline-block', transform: `translateX(${bob}px)`}}>👉</span>
      </div>
    </AbsoluteFill>
  );
};

const LineNG: React.FC = () => <LineOK ng />;

const scenes = [Title, S0, S1, Compare, S4, S5, S6, S7, S8, Choose, LineOK, LineNG, Timer, Partner, CTA];

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const bgmVol = (f: number) =>
    interpolate(f, [0, 10, totalFrames - 40, totalFrames], [0, 0.16, 0.16, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Audio src={staticFile('bgm.wav')} volume={bgmVol} />
      {lines.map((l, i) => {
        const S = scenes[i];
        const from = i === 0 ? 0 : starts[i];
        const dur = i === 0 ? starts[1] : len(i);
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <S />
          </Sequence>
        );
      })}
      {lines.map((l, i) => (
        <Sequence key={'v' + i} from={starts[i]} durationInFrames={len(i)}>
          <Audio src={staticFile(l.file)} />
          <Caption text={l.text} dur={len(i)} />
        </Sequence>
      ))}
      <Header />
    </AbsoluteFill>
  );
};
