import React from 'react';

const brailleAlphabet = [
  { char: 'A', dots: [true, false, false, false, false, false] },
  { char: 'B', dots: [true, false, true, false, false, false] },
  { char: 'C', dots: [true, true, false, false, false, false] },
  { char: 'D', dots: [true, true, false, true, false, false] },
  { char: 'E', dots: [true, false, false, true, false, false] },
  { char: 'F', dots: [true, true, true, false, false, false] },
  { char: 'G', dots: [true, true, true, true, false, false] },
  { char: 'H', dots: [true, false, true, true, false, false] },
  { char: 'I', dots: [false, true, true, false, false, false] },
  { char: 'J', dots: [false, true, true, true, false, false] },
  { char: 'K', dots: [true, false, false, false, true, false] },
  { char: 'L', dots: [true, false, true, false, true, false] },
];

function BrailleCell({ dots, char }: { dots: boolean[]; char: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 bg-secondary rounded-xl border border-border hover:border-primary transition-colors" aria-label={`Braille cell for letter ${char}`}>
      <div className="grid grid-cols-2 gap-1.5">
        {dots.map((filled, i) => (
          <div
            key={`dot-${char}-${i}`}
            className={`w-3 h-3 rounded-full border transition-colors ${
              filled ? 'bg-primary border-primary' : 'bg-transparent border-border'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-xs font-bold font-mono-data text-muted-foreground">{char}</span>
    </div>
  );
}

export default function BrailleExplainer() {
  return (
    <section className="py-20" aria-labelledby="braille-explainer-heading">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div>
            <span className="status-badge-info mb-4 inline-flex">What is Braille?</span>
            <h2 id="braille-explainer-heading" className="text-section-title text-foreground mb-6">
              A tactile writing system used by millions
            </h2>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Braille was invented in 1824 by Louis Braille, a Frenchman who lost his sight at age three. The system uses a grid of six raised dots — arranged in two columns of three — to represent letters, numbers, punctuation, and even musical notation.
              </p>
              <p>
                Each unique combination of raised and flat dots within the six-dot cell represents a different character. Grade 1 Braille maps directly to the alphabet; Grade 2 introduces contractions and shorthand forms for common words to speed up reading.
              </p>
              <p>
                Despite digital advances, physical Braille remains essential in signage, educational materials, medication labels, and everyday documents — places where screens are absent or impractical.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-secondary rounded-xl border border-border">
                <p className="font-mono-data text-2xl font-extrabold text-primary mb-1">6</p>
                <p className="text-xs font-semibold text-foreground">Dots per cell</p>
                <p className="text-xs text-muted-foreground">2 columns × 3 rows</p>
              </div>
              <div className="p-4 bg-secondary rounded-xl border border-border">
                <p className="font-mono-data text-2xl font-extrabold text-primary mb-1">64</p>
                <p className="text-xs font-semibold text-foreground">Unique combinations</p>
                <p className="text-xs text-muted-foreground">Including blank cell</p>
              </div>
              <div className="p-4 bg-success-bg rounded-xl border border-success/10">
                <p className="font-mono-data text-2xl font-extrabold text-accent mb-1">200+</p>
                <p className="text-xs font-semibold text-foreground">Languages supported</p>
                <p className="text-xs text-muted-foreground">Worldwide Braille codes</p>
              </div>
              <div className="p-4 bg-info-bg rounded-xl border border-info/10">
                <p className="font-mono-data text-2xl font-extrabold text-info mb-1">1824</p>
                <p className="text-xs font-semibold text-foreground">Year invented</p>
                <p className="text-xs text-muted-foreground">Louis Braille, France</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Braille Alphabet — A to L</p>
            <div className="grid grid-cols-6 gap-2" aria-label="Braille alphabet chart for letters A through L">
              {brailleAlphabet.map(entry => (
                <BrailleCell key={`alpha-${entry.char}`} dots={entry.dots} char={entry.char} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Filled dots represent raised embossed points. BrailleVision AI detects these dot patterns using computer vision and maps them to characters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}