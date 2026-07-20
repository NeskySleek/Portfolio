"use client";

import { Volume2, VolumeX } from "lucide-react";
import { play, setEnabled as setCuelumeEnabled } from "cuelume";
import { useEffect, useState } from "react";
import { SOUND_PREFERENCE_KEY } from "./interaction-sounds";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => setEnabled(localStorage.getItem(SOUND_PREFERENCE_KEY) !== "off"), []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    localStorage.setItem(SOUND_PREFERENCE_KEY, next ? "on" : "off");
    setCuelumeEnabled(next);
    if (next) {
      play("ready");
    }
  };

  return <button className="icon-button sound-toggle" type="button" onClick={toggle} aria-pressed={enabled} aria-label={enabled ? "Turn interaction sounds off" : "Turn interaction sounds on"}>{enabled ? <Volume2 size={15}/> : <VolumeX size={15}/>}</button>;
}
