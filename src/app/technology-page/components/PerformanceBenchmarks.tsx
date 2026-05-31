import React from 'react';

const benchmarks = [
  { id: 'bench-1', metric: 'Avg Detection Latency', value: '847ms', target: '< 1500ms', status: 'pass', note: 'Measured on mid-range laptop, 1080p input' },
  { id: 'bench-2', metric: 'Grade 1 Accuracy', value: '98.2%', target: '> 95%', status: 'pass', note: 'On standardized Braille test set (n=2,000)' },
  { id: 'bench-3', metric: 'Grade 2 Accuracy', value: '91.4%', target: '> 90%', status: 'pass', note: 'Contraction resolution including common words' },
  { id: 'bench-4', metric: 'Min Supported Resolution', value: '300 DPI', target: '300 DPI', status: 'pass', note: 'Below this threshold cell detection degrades' },
  { id: 'bench-5', metric: 'Model Size (ONNX)', value: '3.2 MB', target: '< 10 MB', status: 'pass', note: 'YOLOv8-nano quantized to INT8' },
  { id: 'bench-6', metric: 'Max Cells per Frame', value: '64', target: '> 40', status: 'pass', note: 'A4 page at standard Braille cell spacing' },
  { id: 'bench-7', metric: 'False Positive Rate', value: '2.8%', target: '< 3%', status: 'warn', note: 'Marginally above target on low-contrast paper' },
  { id: 'bench-8', metric: 'Mobile Processing Time', value: '2.1s', target: '< 2.0s', status: 'fail', note: 'iOS Safari — optimization in progress' },
];

export default function PerformanceBenchmarks() {
  return (
    <section className="py-20" aria-labelledby="bench-heading">
      <div className="section-container">
        <div className="mb-10">
          <span className="status-badge-warning mb-4 inline-flex">Performance</span>
          <h2 id="bench-heading" className="text-section-title text-foreground mb-3">
            Benchmark Results
          </h2>
          <p className="text-muted-foreground">Measured against our internal performance targets — May 2026.</p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm" aria-label="Performance benchmarks">
            <thead className="bg-muted">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Metric</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Measured</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Target</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Notes</th>
              </tr>
            </thead>
            <tbody>
              {benchmarks?.map((b, idx) => (
                <tr key={b?.id} className={`border-t border-border hover:bg-muted/40 transition-colors ${idx % 2 === 0 ? '' : 'bg-muted/10'}`}>
                  <td className="px-5 py-3 font-semibold text-foreground">{b?.metric}</td>
                  <td className="px-5 py-3 font-mono-data font-bold text-foreground">{b?.value}</td>
                  <td className="px-5 py-3 font-mono-data text-muted-foreground">{b?.target}</td>
                  <td className="px-5 py-3">
                    {b?.status === 'pass' && <span className="status-badge-success">Pass</span>}
                    {b?.status === 'warn' && <span className="status-badge-warning">Marginal</span>}
                    {b?.status === 'fail' && <span className="status-badge-danger">Needs Work</span>}
                  </td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{b?.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}