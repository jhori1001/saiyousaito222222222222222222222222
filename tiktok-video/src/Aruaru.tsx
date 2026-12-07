import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import lines from './lines3.json';

const FPS = 30;
const LEAD = 3, GAP = 5, TAIL = 30;
const starts: number[] = [];
let cur = LEAD;
for (const l of lines) { starts.push(cur); cur += Math.ceil(l.sec * FPS) + GAP; }
export const aruaruFrames = cur + TAIL;
const len = (i: number) => (i + 1 < starts.length ? starts[i + 1] : aruaruFrames) - starts[i];

const CHARA = 'img/chara/01.jpg';
type It = {head: string; emoji: string; tip: string; zoom: number; pos: string; bubbles?: [string, 'l' | 'r'][]};
const ITEMS: It[] = [
  {head: '「今度絶対行こう！」で\n深夜までLINE', emoji: '🌙', tip: '盛り上がり＝約束、ではない', zoom: 1.0, pos: '50% 0%',
    bubbles: [['今度絶対行こう！！', 'r'], ['行こ行こ🔥', 'l']]},
  {head: '翌日には\nもうお店を調べてる', emoji: '🔍', tip: '予約はまだしなくて大丈夫', zoom: 1.25, pos: '60% 20%'},
  {head: 'なのに\n日程の話が出てこない', emoji: '📅', tip: '「どれなら行けそう？」と聞いてみて', zoom: 1.1, pos: '40% 10%'},
  {head: '「楽しかったの私だけ？」\nとLINEを読み返す', emoji: '📱', tip: '読み返すより、次の一手を一つ', zoom: 1.35, pos: '55% 25%'},
  {head: '案を3つ出したら\n全部「いいね！」', emoji: '👍', tip: '一つ選んで日時まで決めたい', zoom: 1.0, pos: '50% 0%',
    bubbles: [['水族館？カフェ？映画？', 'r'], ['全部いいね！', 'l']]},
  {head: 'グループでは毎週会うのに\n二人きりはゼロ', emoji: '👥', tip: '友達の予定と二人の希望は分ける', zoom: 1.2, pos: '45% 15%'},
  {head: '雑談の「いつか行こう」で\n相手が土曜を空けてた', emoji: '😳', tip: '「まだ候補だよ」と一言そえる', zoom: 1.3, pos: '50% 20%'},
];

const C = {bg: '#f6f1e7', green: '#3f6f55', deep: '#24402f', pink: '#e98a8a', rose: '#c65d5d', ink: '#2c2a26', sub: '#7a7266', mint: '#dfeee3'};
const font = '"Zen Maru Gothic", sans-serif';
const pop = (f: number, fps: number, d = 0) => spring({frame: f - d, fps, config: {damping: 13, stiffness: 180, mass: 0.7}});

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, #eaf2ea 100%)`}} />
);

const Header: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / aruaruFrames) * 100}%`, background: C.pink}} />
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

const Title: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f + 8, fps, config: {damping: 12, stiffness: 200}});
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, color: C.deep,
        transform: `scale(${s})`}}>
        <div style={{fontSize: 130, lineHeight: 1.1}}>ENFP<span style={{color: C.pink}}>×</span>ボス猫</div>
        <div style={{fontSize: 104, lineHeight: 1.25}}>の恋愛あるある</div>
        <div style={{display: 'inline-block', marginTop: 18, fontSize: 78, color: '#fff', background: C.rose, padding: '6px 38px',
          borderRadius: 24}}>いくつ当てはまる？</div>
      </div>
      <div style={{position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, fps, 6)})`}}>
        <div style={{width: 380, height: 380, borderRadius: 999, overflow: 'hidden', border: '8px solid #fff', boxShadow: '0 10px 26px rgba(0,0,0,0.2)'}}>
          <Img src={staticFile(CHARA)} style={{width: '100%', height: '125%', objectFit: 'cover', objectPosition: 'top'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Item: React.FC<{i: number; dur: number}> = ({i, dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const it = ITEMS[i];
  const stampAt = Math.round(dur * 0.62);
  const st = pop(f, fps, stampAt);
  const z = 1.04 + f * 0.0008;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 245, left: 70, display: 'flex', gap: 10}}>
        {ITEMS.map((_, k) => (
          <div key={k} style={{width: 56, height: 12, borderRadius: 6, background: k <= i ? C.pink : '#ddd5c8'}} />
        ))}
      </div>
      <div style={{position: 'absolute', top: 290, left: 70, right: 70, display: 'flex', alignItems: 'flex-start', gap: 26}}>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 130, lineHeight: 1, color: C.pink,
          transform: `scale(${pop(f, fps)})`}}>{String(i + 1).padStart(2, '0')}</div>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 58, lineHeight: 1.3, color: C.deep, whiteSpace: 'pre-line',
          paddingTop: 8, opacity: pop(f, fps, 3), transform: `translateX(${(1 - pop(f, fps, 3)) * 40}px)`}}>{it.head}</div>
      </div>
      <div style={{position: 'absolute', top: 500, left: 170, width: 740, height: 700, borderRadius: 50, overflow: 'hidden',
        boxShadow: '0 20px 44px rgba(0,0,0,0.22)', transform: `scale(${0.9 + 0.1 * pop(f, fps, 2)})`}}>
        <Img src={staticFile(CHARA)} style={{width: '100%', height: '100%', objectFit: 'cover',
          objectPosition: it.pos, transform: `scale(${z * it.zoom})`, transformOrigin: it.pos}} />
        {it.bubbles && (
          <div style={{position: 'absolute', left: 30, right: 30, top: 80}}>
            {it.bubbles.map(([t, side], k) => {
              const b = pop(f, fps, 10 + k * 14);
              return (
                <div key={k} style={{display: 'flex', justifyContent: side === 'r' ? 'flex-end' : 'flex-start', margin: '14px 0',
                  transform: `scale(${b})`, transformOrigin: side === 'r' ? 'right' : 'left'}}>
                  <div style={{background: side === 'r' ? '#8de08a' : '#fff', borderRadius: 30, padding: '16px 26px', fontFamily: font,
                    fontWeight: 700, fontSize: 42, color: C.ink, boxShadow: '0 6px 14px rgba(0,0,0,0.2)'}}>{t}</div>
                </div>
              );
            })}
          </div>
        )}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '22px 30px', background: 'rgba(36,64,47,0.85)',
          fontFamily: font, fontWeight: 700, fontSize: 34, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap',
          transform: `translateY(${(1 - st) * 120}px)`}}>💡 {it.tip}</div>
      </div>
      <div style={{position: 'absolute', top: 440, left: 90, fontSize: 150,
        transform: `scale(${pop(f, fps, 6)}) rotate(${Math.sin(f / 6) * 8 - 10}deg)`}}>{it.emoji}</div>
      <div style={{position: 'absolute', top: 470, right: 130, transform: `scale(${st}) rotate(12deg)`, opacity: Math.min(1, st * 2)}}>
        <div style={{fontFamily: font, fontWeight: 900, fontSize: 52, color: C.rose, border: `6px solid ${C.rose}`, borderRadius: 999,
          padding: '10px 28px', background: 'rgba(255,255,255,0.95)'}}>わかる！✓</div>
      </div>
      <Sequence from={stampAt} durationInFrames={20}><Audio src={staticFile('ding.wav')} volume={0.35} /></Sequence>
    </AbsoluteFill>
  );
};

const Comment: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        transform: `scale(${pop(f, fps)})`}}>
        <div style={{fontSize: 96, color: C.deep}}>いくつ</div>
        <div style={{fontSize: 96, color: C.deep}}>当てはまった？</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 18, marginTop: 50}}>
          {['0〜2', '3〜5', '6〜7'].map((t, k) => (
            <div key={t} style={{fontSize: 54, color: '#fff', background: [C.green, C.pink, C.rose][k], borderRadius: 24,
              padding: '16px 30px', transform: `scale(${pop(f, fps, 8 + k * 5)})`}}>{t}個</div>
          ))}
        </div>
        <div style={{fontSize: 60, color: C.rose, marginTop: 50}}>💬 コメントで教えてね</div>
      </div>
    </AbsoluteFill>
  );
};

const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bob = Math.sin(f / 4) * 12;
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 280, width: '100%', display: 'flex', justifyContent: 'center', transform: `scale(${pop(f, fps)})`}}>
        <div style={{width: 560, height: 620, borderRadius: 50, overflow: 'hidden', boxShadow: '0 20px 44px rgba(0,0,0,0.22)'}}>
          <Img src={staticFile(CHARA)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        fontSize: 56, lineHeight: 1.35, color: C.deep, transform: `scale(${pop(f, fps, 20)})`}}>
        盛り上がりを約束に変えるコツは<br /><span style={{color: C.rose}}>プロフのリンク</span>から
        <span style={{display: 'inline-block', transform: `translateX(${bob}px)`}}>👉</span>
      </div>
    </AbsoluteFill>
  );
};

export const Aruaru: React.FC = () => {
  const bgmVol = (f: number) =>
    interpolate(f, [0, 8, aruaruFrames - 30, aruaruFrames], [0, 0.18, 0.18, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Audio src={staticFile('bgm.wav')} volume={bgmVol} playbackRate={1.1} />
      {lines.map((l, i) => {
        const from = i === 0 ? 0 : starts[i];
        const dur = i === 0 ? starts[1] : len(i);
        const body = i === 0 ? <Title /> : i <= 7 ? <Item i={i - 1} dur={dur} /> : i === 8 ? <Comment /> : <CTA />;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            {body}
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
