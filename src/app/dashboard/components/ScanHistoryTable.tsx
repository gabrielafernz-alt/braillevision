'use client';
import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, Eye, Download, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScanSession {
  id: string;
  timestamp: string;
  fileName: string;
  inputType: 'camera' | 'upload';
  cellsDetected: number;
  charsRecognized: number;
  confidence: number;
  processingMs: number;
  status: 'complete' | 'error' | 'partial';
}

const MOCK_SESSIONS: ScanSession[] = [
  { id: 'scan-001', timestamp: '2026-05-31 10:38', fileName: 'braille_letter_001.jpg', inputType: 'upload', cellsDetected: 24, charsRecognized: 48, confidence: 97.2, processingMs: 812, status: 'complete' },
  { id: 'scan-002', timestamp: '2026-05-31 09:54', fileName: 'Live Camera', inputType: 'camera', cellsDetected: 18, charsRecognized: 36, confidence: 94.8, processingMs: 1043, status: 'complete' },
  { id: 'scan-003', timestamp: '2026-05-31 09:21', fileName: 'grade2_passage.png', inputType: 'upload', cellsDetected: 42, charsRecognized: 84, confidence: 88.3, processingMs: 1284, status: 'partial' },
  { id: 'scan-004', timestamp: '2026-05-30 16:47', fileName: 'Live Camera', inputType: 'camera', cellsDetected: 31, charsRecognized: 62, confidence: 96.1, processingMs: 934, status: 'complete' },
  { id: 'scan-005', timestamp: '2026-05-30 15:12', fileName: 'book_page_12.jpg', inputType: 'upload', cellsDetected: 0, charsRecognized: 0, confidence: 0, processingMs: 320, status: 'error' },
  { id: 'scan-006', timestamp: '2026-05-30 14:30', fileName: 'braille_menu.png', inputType: 'upload', cellsDetected: 16, charsRecognized: 32, confidence: 99.1, processingMs: 748, status: 'complete' },
  { id: 'scan-007', timestamp: '2026-05-30 11:05', fileName: 'Live Camera', inputType: 'camera', cellsDetected: 22, charsRecognized: 44, confidence: 92.7, processingMs: 1102, status: 'complete' },
  { id: 'scan-008', timestamp: '2026-05-29 17:38', fileName: 'signage_scan.jpg', inputType: 'upload', cellsDetected: 8, charsRecognized: 16, confidence: 95.4, processingMs: 624, status: 'complete' },
  { id: 'scan-009', timestamp: '2026-05-29 14:22', fileName: 'Live Camera', inputType: 'camera', cellsDetected: 35, charsRecognized: 70, confidence: 91.8, processingMs: 1198, status: 'partial' },
  { id: 'scan-010', timestamp: '2026-05-29 10:14', fileName: 'textbook_ch3.png', inputType: 'upload', cellsDetected: 58, charsRecognized: 116, confidence: 96.8, processingMs: 1456, status: 'complete' },
  { id: 'scan-011', timestamp: '2026-05-28 16:55', fileName: 'Live Camera', inputType: 'camera', cellsDetected: 27, charsRecognized: 54, confidence: 93.5, processingMs: 987, status: 'complete' },
  { id: 'scan-012', timestamp: '2026-05-28 13:40', fileName: 'pharmacy_label.jpg', inputType: 'upload', cellsDetected: 12, charsRecognized: 24, confidence: 98.4, processingMs: 701, status: 'complete' },
];

type SortKey = keyof ScanSession;

const statusBadge = (status: ScanSession['status']) => {
  if (status === 'complete') return <span className="status-badge-success">Complete</span>;
  if (status === 'partial') return <span className="status-badge-warning">Partial</span>;
  return <span className="status-badge-danger">Error</span>;
};

const inputBadge = (type: ScanSession['inputType']) =>
  type === 'camera'
    ? <span className="status-badge-info">Camera</span>
    : <span className="status-badge-neutral">Upload</span>;

export default function ScanHistoryTable() {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(8);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
    setPage(1);
  };

  const filtered = MOCK_SESSIONS.filter(s =>
    s.fileName.toLowerCase().includes(search.toLowerCase()) ||
    s.id.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ChevronUp size={13} className="text-muted-foreground/40" aria-hidden="true" />;
    return sortDir === 'asc'
      ? <ChevronUp size={13} className="text-primary" aria-hidden="true" />
      : <ChevronDown size={13} className="text-primary" aria-hidden="true" />;
  };

  return (
    <section aria-labelledby="history-heading" className="app-card">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h2 id="history-heading" className="text-base font-700 text-foreground">Scan History</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} sessions total</p>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by filename or ID..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-64"
            aria-label="Search scan history"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm" aria-label="Scan session history">
          <thead className="bg-muted">
            <tr>
              {[
                { key: 'id' as SortKey, label: 'Session ID' },
                { key: 'timestamp' as SortKey, label: 'Timestamp' },
                { key: 'fileName' as SortKey, label: 'Source' },
                { key: 'inputType' as SortKey, label: 'Input' },
                { key: 'cellsDetected' as SortKey, label: 'Cells' },
                { key: 'charsRecognized' as SortKey, label: 'Chars' },
                { key: 'confidence' as SortKey, label: 'Confidence' },
                { key: 'processingMs' as SortKey, label: 'Time (ms)' },
                { key: 'status' as SortKey, label: 'Status' },
              ].map(col => (
                <th
                  key={`th-${col.key}`}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap cursor-pointer select-none hover:text-foreground transition-colors"
                  onClick={() => handleSort(col.key)}
                  aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    <SortIcon col={col.key} />
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-4 py-12 text-center">
                  <p className="text-sm font-semibold text-muted-foreground">No scan sessions match your search</p>
                  <p className="text-xs text-muted-foreground mt-1">Try a different filename or session ID</p>
                </td>
              </tr>
            ) : (
              paginated.map((session, idx) => (
                <tr
                  key={session.id}
                  className={`border-t border-border hover:bg-muted/40 transition-colors group ${idx % 2 === 0 ? '' : 'bg-muted/20'}`}
                >
                  <td className="px-4 py-3 font-mono-data text-xs text-muted-foreground whitespace-nowrap">{session.id}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{session.timestamp}</td>
                  <td className="px-4 py-3 text-xs text-foreground font-medium max-w-[140px] truncate" title={session.fileName}>{session.fileName}</td>
                  <td className="px-4 py-3">{inputBadge(session.inputType)}</td>
                  <td className="px-4 py-3 font-mono-data text-sm font-semibold text-foreground">{session.cellsDetected === 0 ? '—' : session.cellsDetected}</td>
                  <td className="px-4 py-3 font-mono-data text-sm text-foreground">{session.charsRecognized === 0 ? '—' : session.charsRecognized}</td>
                  <td className="px-4 py-3">
                    {session.confidence === 0 ? (
                      <span className="font-mono-data text-xs text-muted-foreground">—</span>
                    ) : (
                      <span className={`font-mono-data text-sm font-semibold ${session.confidence >= 95 ? 'text-accent' : session.confidence >= 88 ? 'text-warning' : 'text-danger'}`}>
                        {session.confidence}%
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono-data text-sm text-foreground">{session.processingMs}ms</td>
                  <td className="px-4 py-3">{statusBadge(session.status)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors" aria-label={`View session ${session.id}`} title="View session">
                        <Eye size={14} aria-hidden="true" />
                      </button>
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors" aria-label={`Download results for ${session.id}`} title="Download results">
                        <Download size={14} aria-hidden="true" />
                      </button>
                      <button className="p-1.5 rounded-lg text-muted-foreground hover:text-danger hover:bg-danger-bg transition-colors" aria-label={`Delete session ${session.id}`} title="Delete session">
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Rows per page:</span>
          <select
            value={perPage}
            onChange={e => { setPerPage(Number(e.target.value)); setPage(1); }}
            className="bg-secondary border border-border rounded-lg px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="Rows per page"
          >
            {[5, 8, 10, 20].map(n => (
              <option key={`perpage-${n}`} value={n}>{n}</option>
            ))}
          </select>
          <span>
            {(page - 1) * perPage + 1}–{Math.min(page * perPage, sorted.length)} of {sorted.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={`page-${p}`}
              onClick={() => setPage(p)}
              className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${
                page === p
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-primary hover:bg-secondary'
              }`}
              aria-label={`Page ${p}`}
              aria-current={page === p ? 'page' : undefined}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}