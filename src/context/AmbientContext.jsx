import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const AmbientContext = createContext(null);

export function AmbientProvider({ children }) {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem("portfolio-ambient") === "on";
  });
  const audioRef = useRef({
    context: null,
    masterGain: null,
    padGain: null,
    shimmerGain: null,
    lowpass: null,
    pulseLfo: null,
    pulseGain: null,
    toneLfo: null,
    toneDepth: null,
    oscillators: []
  });

  useEffect(() => {
    document.documentElement.dataset.ambient = enabled ? "on" : "off";
    window.localStorage.setItem("portfolio-ambient", enabled ? "on" : "off");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      stopAmbientAudio(audioRef.current);
      return;
    }

    startAmbientAudio(audioRef.current).catch(() => {
      setEnabled(false);
    });

    return () => stopAmbientAudio(audioRef.current);
  }, [enabled]);

  const value = useMemo(
    () => ({
      enabled,
      toggleAmbient: () => setEnabled((current) => !current)
    }),
    [enabled]
  );

  return <AmbientContext.Provider value={value}>{children}</AmbientContext.Provider>;
}

export function useAmbient() {
  const context = useContext(AmbientContext);
  if (!context) {
    throw new Error("useAmbient must be used inside AmbientProvider");
  }
  return context;
}

async function startAmbientAudio(store) {
  if (typeof window === "undefined") {
    return;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    throw new Error("Web Audio API not supported");
  }

  if (!store.context) {
    const context = new AudioContextClass();
    const masterGain = context.createGain();
    const padGain = context.createGain();
    const shimmerGain = context.createGain();
    const lowpass = context.createBiquadFilter();
    const pulseLfo = context.createOscillator();
    const pulseGain = context.createGain();
    const toneLfo = context.createOscillator();
    const toneDepth = context.createGain();

    masterGain.gain.value = 0;
    padGain.gain.value = 0.032;
    shimmerGain.gain.value = 0.006;
    lowpass.type = "lowpass";
    lowpass.frequency.value = 880;
    lowpass.Q.value = 0.8;
    pulseLfo.frequency.value = 0.045;
    pulseGain.gain.value = 0.012;
    toneLfo.frequency.value = 0.018;
    toneDepth.gain.value = 120;

    const padVoices = [
      { frequency: 130.81, type: "triangle", detune: -4 },
      { frequency: 196, type: "sine", detune: 3 },
      { frequency: 261.63, type: "triangle", detune: -2 }
    ];

    const oscillators = padVoices.map(({ frequency, type, detune }) => {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      oscillator.detune.value = detune;
      oscillator.connect(padGain);
      oscillator.start();
      return oscillator;
    });

    const shimmer = context.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = 523.25;
    shimmer.connect(shimmerGain);
    shimmer.start();
    oscillators.push(shimmer);

    pulseLfo.connect(pulseGain);
    pulseGain.connect(masterGain.gain);
    pulseLfo.start();

    toneLfo.connect(toneDepth);
    toneDepth.connect(lowpass.frequency);
    toneLfo.start();

    padGain.connect(lowpass);
    shimmerGain.connect(lowpass);
    lowpass.connect(masterGain);
    masterGain.connect(context.destination);

    store.context = context;
    store.masterGain = masterGain;
    store.padGain = padGain;
    store.shimmerGain = shimmerGain;
    store.lowpass = lowpass;
    store.pulseLfo = pulseLfo;
    store.pulseGain = pulseGain;
    store.toneLfo = toneLfo;
    store.toneDepth = toneDepth;
    store.oscillators = oscillators;
  }

  if (store.context.state === "suspended") {
    await store.context.resume();
  }

  const now = store.context.currentTime;
  store.masterGain.gain.cancelScheduledValues(now);
  store.masterGain.gain.setValueAtTime(store.masterGain.gain.value, now);
  store.masterGain.gain.linearRampToValueAtTime(0.055, now + 1.8);
}

function stopAmbientAudio(store) {
  if (!store.context || !store.masterGain) {
    return;
  }

  const now = store.context.currentTime;
  store.masterGain.gain.cancelScheduledValues(now);
  store.masterGain.gain.setValueAtTime(store.masterGain.gain.value, now);
  store.masterGain.gain.linearRampToValueAtTime(0, now + 0.6);
}
