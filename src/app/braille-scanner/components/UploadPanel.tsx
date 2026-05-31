'use client';
import React, { useState, useRef, useCallback } from 'react';
import { Upload, Image as ImageIcon, FileImage } from 'lucide-react';
import { ScanStatus } from './BrailleScannerClient';

interface UploadPanelProps {
  onImageUpload: (src: string) => void;
  scanStatus: ScanStatus;
}

export default function UploadPanel({ onImageUpload, scanStatus }: UploadPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isProcessing = ['processing', 'detected', 'translating'].includes(scanStatus);

  const processFile = useCallback((file: File) => {
    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageUpload(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  }, [onImageUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  return (
    <div className="app-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground flex items-center gap-2">
          <ImageIcon size={18} className="text-primary" aria-hidden="true" />
          Upload Braille Image
        </h2>
        <span className="text-xs text-muted-foreground">JPG, PNG, JPEG supported</span>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-4 transition-all duration-200 cursor-pointer ${
          isDragging
            ? 'border-accent bg-success-bg'
            : isProcessing
            ? 'border-border bg-muted/30 cursor-not-allowed opacity-60' :'border-border hover:border-primary hover:bg-secondary/50'
        }`}
        role="button"
        aria-label="Drop Braille image here or click to browse files"
        tabIndex={isProcessing ? -1 : 0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
      >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${isDragging ? 'bg-success-bg' : 'bg-secondary'}`}>
          {fileName ? (
            <FileImage size={28} className="text-accent" aria-hidden="true" />
          ) : (
            <Upload size={28} className={isDragging ? 'text-accent' : 'text-primary'} aria-hidden="true" />
          )}
        </div>

        {fileName ? (
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">{fileName}</p>
            <p className="text-xs text-muted-foreground mt-1">Click to replace</p>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">
              {isDragging ? 'Drop your Braille image here' : 'Drag & drop or click to upload'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Supports JPG, PNG, JPEG up to 10MB</p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload Braille image file"
          disabled={isProcessing}
        />
      </div>

      {isProcessing && (
        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground" role="status" aria-live="polite">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true" />
          Processing image...
        </div>
      )}
    </div>
  );
}