import {Composition} from 'remotion';
import {Main, FPS, totalFrames} from './Main';
import {Aruaru, aruaruFrames} from './Aruaru';

export const RemotionRoot = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="Aruaru" component={Aruaru} durationInFrames={aruaruFrames} fps={30} width={1080} height={1920} />
  </>
);
