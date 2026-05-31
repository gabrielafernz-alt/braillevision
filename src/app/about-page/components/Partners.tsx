import React from 'react';

const partners = [
  { id: 'partner-1', name: 'National Association for the Blind', country: 'India', type: 'NGO' },
  { id: 'partner-2', name: 'Royal National Institute of Blind People', country: 'UK', type: 'NGO' },
  { id: 'partner-3', name: 'Perkins School for the Blind', country: 'USA', type: 'Education' },
  { id: 'partner-4', name: 'Lighthouse for the Blind', country: 'USA', type: 'Education' },
  { id: 'partner-5', name: 'Braille Without Borders', country: 'Global', type: 'NGO' },
  { id: 'partner-6', name: 'Sense International', country: 'Global', type: 'NGO' },
];

export default function Partners() {
  return (
    <section className="py-20" aria-labelledby="partners-heading">
      <div className="section-container">
        <div className="text-center mb-10">
          <h2 id="partners-heading" className="text-section-title text-foreground mb-3">
            Partner Organizations
          </h2>
          <p className="text-muted-foreground">Working alongside these organizations to reach the communities that need this most.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {partners?.map(p => (
            <div key={p?.id} className="app-card text-center card-hover p-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3">
                <span className="text-sm font-bold text-primary">{p?.name?.charAt(0)}</span>
              </div>
              <p className="text-xs font-semibold text-foreground leading-tight mb-1">{p?.name}</p>
              <p className="text-xs text-muted-foreground">{p?.country}</p>
              <span className="status-badge-neutral mt-2 inline-flex">{p?.type}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}