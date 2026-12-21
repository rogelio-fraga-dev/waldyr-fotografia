import { asset } from "@/shared/asset";

/** Som do site. Os arames leem beat() para vibrar com a música. */
let audio: HTMLAudioElement | null = null;
let context: AudioContext | null = null;
let gain: GainNode;
let analyser: AnalyserNode;
let bins: Uint8Array<ArrayBuffer>;
let average = 0;
let fading = 0;

const VOLUME = 0.6;

// Enquanto um vídeo com som está aberto, a música espera.
export const VIDEO_OPEN = "video-aberto";
export const VIDEO_CLOSE = "video-fechado";

// Precisa ser chamado dentro de um clique ou tecla: o navegador bloqueia som sem isso.
export async function play() {
  if (!audio || !context) {
    audio = new Audio(asset("/midia/musica/musica-waldyr.mp3"));
    audio.loop = true;
    context = new AudioContext();
    gain = context.createGain();
    gain.gain.value = 0;
    analyser = context.createAnalyser();
    analyser.fftSize = 512;
    bins = new Uint8Array(analyser.frequencyBinCount);
    context.createMediaElementSource(audio).connect(analyser);
    analyser.connect(gain).connect(context.destination);
  }
  clearTimeout(fading);
  const resumed = context.resume();
  await audio.play();
  await resumed;
  gain.gain.cancelScheduledValues(context.currentTime);
  gain.gain.setTargetAtTime(VOLUME, context.currentTime, 0.5);
}

export function pause() {
  if (!audio || !context) return;
  gain.gain.cancelScheduledValues(context.currentTime);
  gain.gain.setTargetAtTime(0, context.currentTime, 0.06);
  clearTimeout(fading);
  fading = window.setTimeout(() => audio!.pause(), 260);
}

/** Força do grave agora (0 a 1) e quanto ela passou da média recente. */
export function beat() {
  if (!audio || audio.paused) return { level: 0, hit: 0 };
  analyser.getByteFrequencyData(bins);
  let sum = 0;
  for (let i = 1; i < 9; i++) sum += bins[i];
  const level = sum / 8 / 255;
  average += (level - average) * 0.02;
  return { level, hit: Math.max(0, level - average) };
}
