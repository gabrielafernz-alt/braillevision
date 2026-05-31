import React from 'react';

const endpoints = [
  {
    id: 'api-detect',
    method: 'POST',
    path: '/api/braille/detect',
    description: 'Submit a base64-encoded image. Returns detected Braille cell bounding boxes, dot patterns, and per-cell confidence scores.',
    requestExample: '{ "image": "data:image/jpeg;base64,..." }',
    responseExample: '{ "cells": [{ "bbox": [x,y,w,h], "dots": [1,0,1,0,0,0], "char": "B", "confidence": 0.97 }] }',
    badge: 'status-badge-danger',
  },
  {
    id: 'api-translate',
    method: 'POST',
    path: '/api/braille/translate',
    description: 'Submit an array of dot patterns. Returns translated English text, handling Grade 1 and Grade 2 Braille contractions.',
    requestExample: '{ "cells": [[1,0,1,0,0,0], [1,1,0,0,0,0]], "grade": 2 }',
    responseExample: '{ "text": "Hello", "grade": 2, "contractions_resolved": 3 }',
    badge: 'status-badge-info',
  },
  {
    id: 'api-tts',
    method: 'POST',
    path: '/api/tts/synthesize',
    description: 'Server-side TTS fallback. Submit English text and voice parameters. Returns audio/mpeg stream.',
    requestExample: '{ "text": "Hello World", "voice": "en-US-Standard-A", "rate": 1.0 }',
    responseExample: 'audio/mpeg binary stream',
    badge: 'status-badge-warning',
  },
];

const methodColor: Record<string, string> = {
  POST: 'bg-info-bg text-info border border-info/20',
  GET: 'bg-success-bg text-accent border border-accent/20',
};

export default function APIOverview() {
  return (
    <section className="py-20 bg-secondary/40" aria-labelledby="api-heading">
      <div className="section-container">
        <div className="mb-10">
          <span className="status-badge-neutral mb-4 inline-flex">API Reference</span>
          <h2 id="api-heading" className="text-section-title text-foreground mb-3">
            Backend Integration Points
          </h2>
          <p className="text-muted-foreground">
            These API endpoints replace the mock data in the current frontend build. Connect your backend detection and TTS services here.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {endpoints.map(ep => (
            <div key={ep.id} className="app-card">
              <div className="flex items-start gap-4 mb-4 flex-wrap">
                <span className={`font-mono-data text-xs font-bold px-2.5 py-1 rounded-lg ${methodColor[ep.method]}`}>{ep.method}</span>
                <code className="font-mono-data text-sm font-semibold text-foreground bg-muted px-3 py-1 rounded-lg">{ep.path}</code>
                <span className={ep.badge}>Backend Required</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{ep.description}</p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Request Body</p>
                  <pre className="bg-foreground/5 border border-border rounded-xl px-4 py-3 text-xs font-mono-data text-foreground overflow-x-auto whitespace-pre-wrap">{ep.requestExample}</pre>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Response</p>
                  <pre className="bg-foreground/5 border border-border rounded-xl px-4 py-3 text-xs font-mono-data text-foreground overflow-x-auto whitespace-pre-wrap">{ep.responseExample}</pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}