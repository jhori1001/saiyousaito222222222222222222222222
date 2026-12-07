import {Composition} from 'remotion';
import {Main, FPS, totalFrames} from './Main';
import {Otosu, otosuFrames} from './Otosu';

export const RemotionRoot = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="Otosu" component={Otosu} durationInFrames={otosuFrames} fps={30} width={1080} height={1920} />
  </>
);
