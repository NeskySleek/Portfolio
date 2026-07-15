"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(localStorage.getItem("portfolio-sound") === "on"), []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    localStorage.setItem("portfolio-sound", next ? "on" : "off");
    if (next) {
      const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(680, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.15);
    }
  };

  return <button className="icon-button" onClick={toggle} aria-label={enabled ? "Turn sound off" : "Turn sound on"}>{enabled ? <Volume2 size={15}/> : <VolumeX size={15}/>}</button>;
}
