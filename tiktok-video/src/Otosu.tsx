import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import lines from './lines4.json';

const FPS = 30;
const LEAD = 3, GAP = 5, TAIL = 30;
const starts: number[] = [];
let cur = LEAD;
for (const l of lines) { starts.push(cur); cur += Math.ceil(l.sec * FPS) + GAP; }
export const otosuFrames = cur + TAIL;
const len = (i: number) => (i + 1 < starts.length ? starts[i + 1] : otosuFrames) - starts[i];

const CHARA = 'img/chara/01.jpg';
const C = {bg: '#f6f1e7', green: '#3f6f55', deep: '#24402f', pink: '#e98a8a', rose: '#c65d5d', ink: '#2c2a26', sub: '#7a7266', mint: '#dfeee3', line: '#a9bfd6'};
const font = '"Zen Maru Gothic", sans-serif';
const pop = (f: number, fps: number, d = 0) => spring({frame: f - d, fps, config: {damping: 13, stiffness: 180, mass: 0.7}});

const Bg: React.FC = () => <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, #eaf2ea 100%)`}} />;

const Header: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / otosuFrames) * 100}%`, background: C.pink}} />
      <div style={{position: 'absolute', top: 120, left: 70, fontFamily: font, fontWeight: 700, fontSize: 34, color: C.green,
        display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 10, height: 40, background: C.green, borderRadius: 4}} />恋のタイプ分析室
      </div>
      <div style={{position: 'absolute', top: 172, left: 94, fontFamily: font, fontWeight: 500, fontSize: 24, color: C.sub}}>
        ※非公式の独自考察です（公式とは無関係）
      </div>
    </>
  );
};

const Caption: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps);
  const parts = text.split(/(「[^」]*」)/);
  return (
    <div style={{position: 'absolute', left: 70, right: 150, top: 1240, display: 'flex', justifyContent: 'center',
      transform: `translateY(${(1 - s) * 24}px)`, opacity: Math.min(1, s * 2)}}>
      <div style={{background: 'rgba(255,255,255,0.95)', borderRadius: 26, padding: '20px 30px', fontFamily: font, fontWeight: 700,
        fontSize: 46, lineHeight: 1.45, color: C.ink, textAlign: 'center', boxShadow: '0 8px 24px rgba(40,50,40,0.15)',
        wordBreak: 'auto-phrase' as any, textWrap: 'balance' as any, borderBottom: `7px solid ${C.green}`}}>
        {parts.map((p, i) => <span key={i} style={p.startsWith('「') ? {color: C.rose} : undefined}>{p}</span>)}
      </div>
    </div>
  );
};

const Bubble: React.FC<{text: string; side: 'l' | 'r'; delay: number; mark?: 'ok' | 'ng'; who?: string}> = ({text, side, delay, mark, who}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps, delay);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: side === 'r' ? 'flex-end' : 'flex-start', margin: '16px 0',
      transform: `scale(${s})`, transformOrigin: side === 'r' ? 'right' : 'left', opacity: Math.min(1, s * 1.5)}}>
      {who && <div style={{fontFamily: font, fontWeight: 700, fontSize: 28, color: '#3d4a5c', margin: '0 12px 6px'}}>{who}</div>}
      <div style={{position: 'relative', background: side === 'r' ? '#8de08a' : '#fff', padding: '20px 28px', borderRadius: 32,
        fontFamily: font, fontWeight: 700, fontSize: 42, color: C.ink, maxWidth: 700, boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
        opacity: mark === 'ng' ? 0.75 : 1}}>
        {text}
        {mark && (
          <div style={{position: 'absolute', top: -26, [side === 'r' ? 'left' : 'right']: -26, width: 64, height: 64, borderRadius: 999,
            background: mark === 'ok' ? C.green : C.rose, color: '#fff', fontSize: 40, fontWeight: 900, display: 'flex',
            alignItems: 'center', justifyContent: 'center', border: '4px solid #fff'} as React.CSSProperties}>{mark === 'ok' ? '○' : '✕'}</div>
        )}
      </div>
    </div>
  );
};

const Phone: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{background: C.line, borderRadius: 44, padding: '34px 36px', boxShadow: '0 14px 34px rgba(0,0,0,0.15)'}}>{children}</div>
);

const Step: React.FC<{n: number; title: React.ReactNode; children: React.ReactNode}> = ({n, title, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 245, left: 70, display: 'flex', gap: 10}}>
        {[1, 2, 3, 4].map((k) => <div key={k} style={{width: 90, height: 12, borderRadius: 6, background: k <= n ? C.pink : '#ddd5c8'}} />)}
      </div>
      <div style={{position: 'absolute', top: 285, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 22,
        transform: `scale(${pop(f, fps)})`, transformOrigin: 'left'}}>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 40, color: '#fff', background: C.rose, borderRadius: 999,
          padding: '10px 28px', whiteSpace: 'nowrap'}}>攻略{n}</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 58, color: C.deep, lineHeight: 1.25}}>{title}</div>
      </div>
      <div style={{position: 'absolute', top: 440, left: 80, right: 80}}>{children}</div>
    </AbsoluteFill>
  );
};

/* scenes */
const Title: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f + 8, fps, config: {damping: 12, stiffness: 200}});
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, color: C.deep,
        transform: `scale(${s})`}}>
        <div style={{fontSize: 136, lineHeight: 1.1}}>ENFP<span style={{color: C.pink}}>×</span>ボス猫</div>
        <div style={{display: 'inline-block', marginTop: 24, fontSize: 104, color: '#fff', background: C.rose, padding: '6px 44px',
          borderRadius: 28}}>を落とすには</div>
      </div>
      <div style={{position: 'absolute', top: 700, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, fps, 4)})`}}>
        <div style={{width: 440, height: 440, borderRadius: 999, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 10px 26px rgba(0,0,0,0.2)'}}>
          <Img src={staticFile(CHARA)} style={{width: '100%', height: '125%', objectFit: 'cover', objectPosition: 'top'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 700, left: 640, fontSize: 130, transform: `scale(${pop(f, fps, 12)}) rotate(${Math.sin(f / 5) * 10}deg)`}}>💘</div>
    </AbsoluteFill>
  );
};

const Moment: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', transform: `scale(${pop(f, fps)})`}}>
        <span style={{fontFamily: font, fontWeight: 900, fontSize: 48, color: '#fff', background: C.pink, borderRadius: 999,
          padding: '10px 34px'}}>💘 ボス猫が落ちる瞬間</span>
      </div>
      <div style={{position: 'absolute', top: 360, left: 290, width: 500, height: 560, borderRadius: 46, overflow: 'hidden',
        boxShadow: '0 18px 40px rgba(0,0,0,0.2)', transform: `scale(${0.9 + 0.1 * pop(f, fps, 3)})`}}>
        <Img src={staticFile(CHARA)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%',
          transform: `scale(${1 + f * 0.0008})`, transformOrigin: '50% 0%'}} />
      </div>
      <div style={{position: 'absolute', top: 950, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: 60,
        color: C.deep, lineHeight: 1.35, opacity: pop(f, fps, 18)}}>
        自分のアイデアを<br /><span style={{color: C.rose}}>一緒に現実にしてくれた</span>とき
      </div>
    </AbsoluteFill>
  );
};

const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const box = (t: React.ReactNode, ok: boolean, d: number) => {
    const s = pop(f, fps, d);
    return (
      <div style={{flex: 1, background: '#fff', borderRadius: 36, padding: '34px 26px', textAlign: 'center', transform: `scale(${s})`,
        boxShadow: '0 10px 26px rgba(0,0,0,0.12)', borderTop: `14px solid ${ok ? C.green : '#bbb'}`, opacity: ok ? 1 : 0.85}}>
        <div style={{fontSize: 100}}>{ok ? '😍' : '😐'}</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 44, color: ok ? C.deep : C.sub, lineHeight: 1.35, marginTop: 10}}>{t}</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 70, color: ok ? C.green : C.rose, marginTop: 10}}>{ok ? '○' : '✕'}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, fontSize: 64,
        color: C.deep, transform: `scale(${pop(f, fps)})`}}>ボス猫が弱いのは？</div>
      <div style={{position: 'absolute', top: 440, left: 70, right: 70, display: 'flex', gap: 30}}>
        {box(<>「楽しそう！」<br />で終わる人</>, false, 6)}
        {box(<>行き方・予算を<br />調べて<br />一案出す人</>, true, 40)}
      </div>
    </AbsoluteFill>
  );
};

const S1: React.FC = () => (
  <Step n={1} title={<>一つ選んで<br />日時まで返す</>}>
    <Phone>
      <Bubble who="ボス猫" text="水族館？カフェ？映画？どれもよくない？✨" side="l" delay={8} />
      <Bubble text="全部いいね！" side="r" delay={34} mark="ng" />
      <Bubble text="水族館がいい！日曜の昼どう？" side="r" delay={70} mark="ok" />
    </Phone>
  </Step>
);

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Step n={2} title={<>条件は<br />先に言ってOK</>}>
      <Phone>
        <Bubble who="ボス猫" text="週末どっか行こ！🎉" side="l" delay={6} />
        <Bubble text="日曜の昼なら行ける！夕方には帰りたいな☺️" side="r" delay={30} mark="ok" />
      </Phone>
      <div style={{marginTop: 40, display: 'flex', gap: 20, justifyContent: 'center'}}>
        {['🕐 時間', '💰 予算', '🔋 体力'].map((t, k) => (
          <div key={t} style={{fontFamily: font, fontWeight: 900, fontSize: 44, color: C.deep, background: '#fff', borderRadius: 999,
            padding: '14px 30px', border: `4px solid ${C.green}`, transform: `scale(${pop(f, fps, 80 + k * 8)})`}}>{t}</div>
        ))}
      </div>
    </Step>
  );
};

const S3: React.FC = () => (
  <Step n={3} title={<>「二人で」を<br />言葉にする</>}>
    <Phone>
      <Bubble text="この前はみんなで楽しかったね！" side="r" delay={8} />
      <Bubble text="よかったら今度、二人で土曜のランチ行かない？" side="r" delay={36} mark="ok" />
      <Bubble who="ボス猫" text="え、行きたい！☺️" side="l" delay={90} />
    </Phone>
  </Step>
);

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Step n={4} title={<>気持ちは<br />言葉で確かめる</>}>
      <div style={{textAlign: 'center', fontFamily: font, fontWeight: 900}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 30}}>
          <div style={{fontSize: 44, whiteSpace: 'nowrap', background: '#fff', borderRadius: 30, padding: '28px 24px', color: C.deep,
            boxShadow: '0 10px 24px rgba(0,0,0,0.1)', transform: `scale(${pop(f, fps, 6)})`}}>📅 予定いっぱい</div>
          <div style={{fontSize: 100, color: C.rose, opacity: pop(f, fps, 20)}}>≠</div>
          <div style={{fontSize: 44, whiteSpace: 'nowrap', background: '#fff', borderRadius: 30, padding: '28px 24px', color: C.deep,
            boxShadow: '0 10px 24px rgba(0,0,0,0.1)', transform: `scale(${pop(f, fps, 30)})`}}>💑 付き合ってる</div>
        </div>
        <div style={{marginTop: 70, transform: `scale(${pop(f, fps, 80)})`}}>
          <Phone>
            <Bubble text="友達としてじゃなく、恋人として会いたいな。どう思う？" side="r" delay={86} mark="ok" />
          </Phone>
        </div>
      </div>
    </Step>
  );
};

const Locked: React.FC<{src: string; label: React.ReactNode; x: number; delay: number; rot: number}> = ({src, label, x, delay, rot}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = pop(f, fps, delay);
  return (
    <div style={{position: 'absolute', top: 300, left: x, width: 440, height: 620, borderRadius: 34, overflow: 'hidden',
      transform: `translateY(${(1 - s) * 200}px) rotate(${rot}deg)`, opacity: s, boxShadow: '0 20px 40px rgba(0,0,0,0.25)', background: '#fff'}}>
      <Img src={staticFile(src)} style={{width: '100%', objectFit: 'cover', objectPosition: 'top', filter: 'blur(9px)'}} />
      <AbsoluteFill style={{background: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontSize: 100}}>🔒</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 50, color: C.deep, background: '#fff', padding: '10px 26px',
          borderRadius: 20, textAlign: 'center', lineHeight: 1.25}}>{label}</div>
      </AbsoluteFill>
    </div>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bob = Math.sin(f / 4) * 12;
  return (
    <AbsoluteFill>
      <Bg />
      <Locked src="img01/flow.png" label={<>告白の<br />タイミング</>} x={60} delay={2} rot={-4} />
      <Locked src="img01/line.png" label={<>LINE例<br />10場面</>} x={560} delay={14} rot={4} />
      <div style={{position: 'absolute', top: 990, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        fontSize: 56, lineHeight: 1.35, color: C.deep, transform: `scale(${pop(f, fps, 30)})`}}>
        さらに詳しく知りたい人は<br /><span style={{color: C.rose}}>プロフのリンク</span>から
        <span style={{display: 'inline-block', transform: `translateX(${bob}px)`}}>👉</span>
      </div>
    </AbsoluteFill>
  );
};

const scenes = [Title, Moment, Compare, S1, S2, S3, S4, CTA];

export const Otosu: React.FC = () => {
  const bgmVol = (f: number) =>
    interpolate(f, [0, 8, otosuFrames - 30, otosuFrames], [0, 0.17, 0.17, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Audio src={staticFile('bgm.wav')} volume={bgmVol} playbackRate={1.1} />
      {lines.map((l, i) => {
        const S = scenes[i];
        const from = i === 0 ? 0 : starts[i];
        const dur = i === 0 ? starts[1] : len(i);
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <S />
            {i > 0 && <Audio src={staticFile('pop.wav')} volume={0.25} />}
          </Sequence>
        );
      })}
      {lines.map((l, i) => (
        <Sequence key={'v' + i} from={starts[i]} durationInFrames={len(i)}>
          <Audio src={staticFile(l.file)} />
          <Caption text={l.text} />
        </Sequence>
      ))}
      <Header />
    </AbsoluteFill>
  );
};
