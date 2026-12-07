import '@fontsource/zen-maru-gothic/500.css';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/zen-maru-gothic/900.css';
import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import lines from './lines2.json';

const FPS = 30;
const LEAD = 3, GAP = 5, TAIL = 30;
const starts: number[] = [];
let cur = LEAD;
for (const l of lines) { starts.push(cur); cur += Math.ceil(l.sec * FPS) + GAP; }
export const aruaruFrames = cur + TAIL;
const len = (i: number) => (i + 1 < starts.length ? starts[i + 1] : aruaruFrames) - starts[i];

const C = {bg: '#f6f1e7', green: '#3f6f55', deep: '#24402f', pink: '#e98a8a', rose: '#c65d5d', ink: '#2c2a26', sub: '#7a7266', mint: '#dfeee3'};
const font = '"Zen Maru Gothic", sans-serif';
const pop = (f: number, fps: number, d = 0) => spring({frame: f - d, fps, config: {damping: 13, stiffness: 180, mass: 0.7}});

const ITEMS = [
  {head: '休日は毎回\nイベントで埋めがち', emoji: '🎡', chara: '03', type: '主役体質', tsukkomi: '何もしない日も、実は大事'},
  {head: 'みんなの前で\n好きな人だけ茶化す', emoji: '😜', chara: '04', type: 'ツンデレヤンキー', tsukkomi: 'その照れ隠し、伝わってないかも'},
  {head: '相手の趣味に全ハマり\n自分の休日が消える', emoji: '🎧', chara: '07', type: 'パーフェクトカメレオン', tsukkomi: '自分の「好き」にも誘ってみて'},
  {head: '仕事中も\n返信チェックしがち', emoji: '📱', chara: '11', type: '恋愛モンスター', tsukkomi: '通知オフの時間、作ろ'},
  {head: '冗談の「付き合う？」が\n本気にされる', emoji: '😳', chara: '15', type: 'デビル天使', tsukkomi: '本気の時は、はっきり言おう'},
  {head: '付き合う前から\n住む街の話で盛り上がる', emoji: '🏡', chara: '16', type: '最後の恋人', tsukkomi: '楽しい想像と約束は別もの'},
  {head: '元気に帰ったあと\n家で一人ぐったり', emoji: '🫠', chara: '02', type: '隠れベイビー', tsukkomi: '「疲れた」って言っていいよ'},
];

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
  const faces = ['03', '11', '15', '16', '04', '07'];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900, color: C.deep,
        transform: `scale(${s})`}}>
        <div style={{fontSize: 150, lineHeight: 1.05}}>ENFP</div>
        <div style={{fontSize: 104, lineHeight: 1.25}}>の恋愛あるある</div>
        <div style={{display: 'inline-block', marginTop: 18, fontSize: 78, color: '#fff', background: C.rose, padding: '6px 38px',
          borderRadius: 24}}>いくつ当てはまる？</div>
      </div>
      <div style={{position: 'absolute', top: 760, left: 0, right: 0, display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
        gap: 18, padding: '0 120px'}}>
        {faces.map((c, i) => (
          <div key={c} style={{width: 190, height: 190, borderRadius: 999, overflow: 'hidden', border: '6px solid #fff',
            boxShadow: '0 8px 18px rgba(0,0,0,0.18)', transform: `scale(${pop(f, fps, 4 + i * 3)})`}}>
            <Img src={staticFile(`img/chara/${c}.jpg`)} style={{width: '100%', height: '130%', objectFit: 'cover', objectPosition: 'top'}} />
          </div>
        ))}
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
        <Img src={staticFile(`img/chara/${it.chara}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover',
          objectPosition: 'top', transform: `scale(${z})`}} />
        <div style={{position: 'absolute', left: 24, bottom: 100, whiteSpace: 'nowrap', background: 'rgba(255,255,255,0.92)', borderRadius: 999,
          padding: '8px 22px', fontFamily: font, fontWeight: 700, fontSize: 28, color: C.green}}>
          相手が{it.type}だと起きやすい
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '22px 30px', background: 'rgba(36,64,47,0.85)',
          fontFamily: font, fontWeight: 700, fontSize: 38, color: '#fff', textAlign: 'center',
          transform: `translateY(${(1 - st) * 120}px)`}}>💡 {it.tsukkomi}</div>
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
  const faces = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16'];
  return (
    <AbsoluteFill>
      <Bg />
      <div style={{position: 'absolute', top: 260, left: 200, right: 200, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16}}>
        {faces.map((c, k) => (
          <div key={c} style={{aspectRatio: '1', borderRadius: 26, overflow: 'hidden', boxShadow: '0 6px 14px rgba(0,0,0,0.15)',
            transform: `scale(${pop(f, fps, k * 1.5)})`}}>
            <Img src={staticFile(`img/chara/${c}.jpg`)} style={{width: '100%', height: '130%', objectFit: 'cover', objectPosition: 'top'}} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', fontFamily: font, fontWeight: 900,
        fontSize: 56, lineHeight: 1.35, color: C.deep, transform: `scale(${pop(f, fps, 20)})`}}>
        相手のタイプ別・恋愛攻略は<br /><span style={{color: C.rose}}>プロフのリンク</span>から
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
