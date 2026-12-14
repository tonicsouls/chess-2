import { chooseMoveForAge } from './aiEngine';

self.onmessage = (ev: MessageEvent<{ requestId: number; fen: string; intelligenceAge: number }>) => {
  const { requestId, fen, intelligenceAge } = ev.data;
  const move = chooseMoveForAge(fen, intelligenceAge);
  self.postMessage({ requestId, move });
};
