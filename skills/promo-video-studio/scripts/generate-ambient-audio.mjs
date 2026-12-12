#!/usr/bin/env node
/**
 * Zero-dependency stereo WAV soundtrack & synced UI-SFX synthesizer for Remotion promo videos.
 * Usage:
 *   node generate-ambient-audio.mjs --out public/audio/soundtrack.wav --duration 30 --mood luxury --cues 0,4.5,11,17.6,25 --clicks 7.2,8.3,9.4,12.0,12.4,12.8
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const outPath = path.resolve(getArg('--out', 'public/audio/soundtrack.wav'));
const durationSec = parseFloat(getArg('--duration', '30'));
const mood = getArg('--mood', 'luxury'); // 'luxury' | 'modern' | 'upbeat'
const cues = getArg('--cues', '0,4.5,11.0,17.6,25.0')
  .split(',')
  .map(Number)
  .filter((n) => !Number.isNaN(n));
const clicks = getArg('--clicks', '7.2,8.3,9.4,12.0,12.4,12.8,14.8,19.0')
  .split(',')
  .map(Number)
  .filter((n) => !Number.isNaN(n));

const sampleRate = 44100;
const numChannels = 2;
const totalSamples = Math.floor(durationSec * sampleRate);
const left = new Float32Array(totalSamples);
const right = new Float32Array(totalSamples);

const CHORDS =
  mood === 'upbeat'
    ? [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 349.23], // Fmaj7
        [196.0, 246.94, 293.66, 392.0],  // G6
      ]
    : mood === 'modern'
    ? [
        [220.0, 277.18, 329.63, 415.3],  // Amaj7
        [185.0, 220.0, 277.18, 329.63],  // F#m7
        [146.83, 185.0, 220.0, 277.18],  // Dmaj7
        [164.81, 207.65, 246.94, 329.63],// E6
      ]
    : [
        // 'luxury' warm D-minor / Bbmaj7 / Gm9 cinematic progression
        [146.83, 220.0, 261.63, 329.63], // Dm9
        [116.54, 174.61, 220.0, 261.63], // Bbmaj7
        [98.0, 146.83, 174.61, 220.0],   // Gm7
        [110.0, 164.81, 207.65, 261.63], // A7sus4 -> resolve
      ];

// 1. Warm Stereo Pad + Gentle Sub-Pulse
for (let i = 0; i < totalSamples; i++) {
  const t = i / sampleRate;
  const chordIdx = Math.floor((t / 6.0) % CHORDS.length);
  const nextIdx = (chordIdx + 1) % CHORDS.length;
  const barPos = (t % 6.0) / 6.0;
  const xfade = barPos > 0.82 ? (barPos - 0.82) / 0.18 : 0;

  let padL = 0;
  let padR = 0;
  for (let n = 0; n < 4; n++) {
    const f1 = CHORDS[chordIdx][n];
    const f2 = CHORDS[nextIdx][n];
    const detune = 1 + (n - 1.5) * 0.0018;
    const v1L = Math.sin(2 * Math.PI * f1 * t) + 0.35 * Math.sin(2 * Math.PI * f1 * 2 * t);
    const v1R = Math.sin(2 * Math.PI * f1 * detune * t) + 0.35 * Math.sin(2 * Math.PI * f1 * 2 * detune * t);
    const v2L = Math.sin(2 * Math.PI * f2 * t) + 0.35 * Math.sin(2 * Math.PI * f2 * 2 * t);
    const v2R = Math.sin(2 * Math.PI * f2 * detune * t) + 0.35 * Math.sin(2 * Math.PI * f2 * 2 * detune * t);
    padL += v1L * (1 - xfade) + v2L * xfade;
    padR += v1R * (1 - xfade) + v2R * xfade;
  }

  // Subtle rhythmic pulse (100 BPM = 1.6667 Hz)
  const beat = (t * (mood === 'upbeat' ? 2.0 : 1.5)) % 1.0;
  const subEnv = Math.exp(-beat * 5.5);
  const rootFreq = CHORDS[chordIdx][0] * 0.5;
  const sub = Math.sin(2 * Math.PI * rootFreq * t) * subEnv * 0.22;

  // Master fade-in (0.8s) and fade-out (1.6s)
  const fadeIn = Math.min(1, t / 0.8);
  const fadeOut = Math.min(1, (durationSec - t) / 1.6);
  const env = Math.max(0, fadeIn * fadeOut);

  left[i] = (padL * 0.055 + sub) * env;
  right[i] = (padR * 0.055 + sub) * env;
}

// 2. Scene Transition Shimmer Chimes
for (const cueTime of cues) {
  const startSample = Math.floor(cueTime * sampleRate);
  const chimeLen = Math.floor(1.4 * sampleRate);
  const notes = [587.33, 880.0, 1174.66];
  for (let j = 0; j < chimeLen && startSample + j < totalSamples; j++) {
    const dt = j / sampleRate;
    const env = Math.exp(-dt * 3.4) * Math.min(1, dt / 0.015);
    let sigL = 0;
    let sigR = 0;
    notes.forEach((freq, idx) => {
      const pan = idx === 0 ? 0.8 : idx === 1 ? 1.0 : 0.7;
      sigL += Math.sin(2 * Math.PI * freq * dt) * pan;
      sigR += Math.sin(2 * Math.PI * (freq * 1.002) * dt) * (1.7 - pan);
    });
    left[startSample + j] += sigL * env * 0.07;
    right[startSample + j] += sigR * env * 0.07;
  }
}

// 3. Crisp UI Tactile Click / Pop Cues
for (const clickTime of clicks) {
  const startSample = Math.floor(clickTime * sampleRate);
  const clickLen = Math.floor(0.08 * sampleRate);
  for (let j = 0; j < clickLen && startSample + j < totalSamples; j++) {
    const dt = j / sampleRate;
    const env = Math.exp(-dt * 65);
    const freq = 1350 - dt * 6000;
    const sample = Math.sin(2 * Math.PI * Math.max(220, freq) * dt) * env * 0.14;
    left[startSample + j] += sample;
    right[startSample + j] += sample;
  }
}

// Encode 16-bit PCM Stereo WAV
const dataSize = totalSamples * numChannels * 2;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(numChannels, 22);
buf.writeUInt32LE(sampleRate, 24);
buf.writeUInt32LE(sampleRate * numChannels * 2, 28);
buf.writeUInt16LE(numChannels * 2, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < totalSamples; i++) {
  const clamp = (v) => Math.max(-0.98, Math.min(0.98, v));
  buf.writeInt16LE(Math.round(clamp(left[i]) * 32767), offset);
  buf.writeInt16LE(Math.round(clamp(right[i]) * 32767), offset + 2);
  offset += 4;
}

fs.mkdirSync(path.dirname(outPath), {recursive: true});
fs.writeFileSync(outPath, buf);
console.log(`Generated stereo WAV soundtrack (${durationSec}s, ${mood}) -> ${outPath}`);
