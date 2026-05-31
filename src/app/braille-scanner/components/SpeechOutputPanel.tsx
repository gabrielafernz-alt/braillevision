'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Pause, Square, ChevronDown } from 'lucide-react';

interface SpeechOutputPanelProps {
  text: string;
}

export default function SpeechOutputPanel({ text }: SpeechOutputPanelProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) {
        setVoices(v);
        const englishVoice = v.find(voice => voice.lang.startsWith('en'));
        if (englishVoice) setSelectedVoice(englishVoice.name);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => { window.speechSynthesis.cancel(); };
  }, []);

  const handleSpeak = () => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speed;
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    utterance.onstart = () => { setIsSpeaking(true); setIsPaused(false); };
    utterance.onend = () => { setIsSpeaking(false); setIsPaused(false); };
    utterance.onerror = () => { setIsSpeaking(false); setIsPaused(false); };
    utteranceRef.current = utterance;
    // Backend integration point: fallback to POST /api/tts for server-side TTS if Web Speech API unavailable
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } else if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const englishVoices = voices.filter(v => v.lang.startsWith('en'));

  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground flex items-center gap-2">
          <Volume2 size={18} className="text-primary" aria-hidden="true" />
          Speech Output
        </h2>
        {isSpeaking && (
          <span className="status-badge-success" role="status" aria-live="polite">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            {isPaused ? 'Paused' : 'Speaking'}
          </span>
        )}
      </div>

      {/* Voice selector */}
      <div className="mb-4">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5" htmlFor="voice-select">
          Voice
        </label>
        <div className="relative">
          <select
            id="voice-select"
            value={selectedVoice}
            onChange={e => setSelectedVoice(e.target.value)}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2 text-sm text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-ring pr-8"
            aria-label="Select speech voice"
          >
            {englishVoices.length === 0 && (
              <option value="">Default Voice</option>
            )}
            {englishVoices.map(voice => (
              <option key={`voice-${voice.name}`} value={voice.name}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" aria-hidden="true" />
        </div>
      </div>

      {/* Speed control */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" htmlFor="speed-slider">
            Speed
          </label>
          <span className="font-mono-data text-xs font-bold text-primary">{speed.toFixed(1)}x</span>
        </div>
        <input
          id="speed-slider"
          type="range"
          min="0.5"
          max="2.0"
          step="0.1"
          value={speed}
          onChange={e => setSpeed(parseFloat(e.target.value))}
          className="w-full accent-primary h-2 rounded-full cursor-pointer"
          aria-label={`Speech speed: ${speed.toFixed(1)}x`}
          aria-valuenow={speed}
          aria-valuemin={0.5}
          aria-valuemax={2.0}
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>0.5x Slow</span>
          <span>1.0x Normal</span>
          <span>2.0x Fast</span>
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex gap-2">
        <button
          onClick={handleSpeak}
          disabled={!text || isSpeaking}
          className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed text-sm py-2.5"
          aria-label="Speak translated text"
        >
          <Volume2 size={16} aria-hidden="true" />
          {isSpeaking ? 'Speaking...' : 'Speak'}
        </button>
        <button
          onClick={handlePause}
          disabled={!isSpeaking}
          className="btn-outline py-2.5 px-3 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label={isPaused ? 'Resume speech' : 'Pause speech'}
          title={isPaused ? 'Resume' : 'Pause'}
        >
          <Pause size={16} aria-hidden="true" />
        </button>
        <button
          onClick={handleStop}
          disabled={!isSpeaking}
          className="p-2.5 rounded-xl border-2 border-danger/30 text-danger hover:bg-danger-bg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Stop speech"
          title="Stop"
        >
          <Square size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}