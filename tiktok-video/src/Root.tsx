import {Composition} from 'remotion';
import {Main, FPS, totalFrames} from './Main';

export const RemotionRoot = () => (
  <Composition id="Main" component={Main} durationInFrames={totalFrames} fps={FPS} width={1080} height={1920} />
);
