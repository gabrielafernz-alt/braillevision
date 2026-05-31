'use client';
import React, { useState } from 'react';
import { FileText, Copy, Download, Trash2, Check } from 'lucide-react';
import { toast } from 'sonner';
import { ScanStatus } from './BrailleScannerClient';

interface TextConversionPanelProps {
  text: string;
  onTextChange: (t: string) => void;
  scanStatus: ScanStatus;
}

export default function TextConversionPanel({ text, onTextChange, scanStatus }: TextConversionPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast.success('Text copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'braille-translation.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Text file downloaded');
  };

  const handleClear = () => {
    onTextChange('');
    toast.info('Text cleared');
  };

  return (
    <div className="app-card flex-1">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground flex items-center gap-2">
          <FileText size={18} className="text-primary" aria-hidden="true" />
          Extracted Text
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            disabled={!text}
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Copy translated text"
            title="Copy text"
          >
            {copied ? <Check size={15} className="text-accent" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          </button>
          <button
            onClick={handleDownload}
            disabled={!text}
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Download translated text as file"
            title="Download text"
          >
            <Download size={15} aria-hidden="true" />
          </button>
          <button
            onClick={handleClear}
            disabled={!text}
            className="p-2 rounded-lg text-muted-foreground hover:text-danger hover:bg-danger-bg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Clear translated text"
            title="Clear text"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <textarea
        value={text}
        onChange={e => onTextChange(e.target.value)}
        placeholder={
          scanStatus === 'idle' ?'Translated text will appear here after scanning...' :'Processing...'
        }
        className="w-full h-36 bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring transition-all"
        aria-label="Translated Braille text — editable"
        aria-live="polite"
      />

      {text && (
        <p className="text-xs text-muted-foreground mt-2 font-mono-data">
          {text.length} characters · {text.split(/\s+/).filter(Boolean).length} words
        </p>
      )}
    </div>
  );
}