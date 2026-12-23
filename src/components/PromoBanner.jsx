import { useState } from 'react';

function PromoBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('TRIPIFY15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="promo-banner fade-up">
      <div>
        <span style={{ color: '#0369a1', fontSize: '0.74rem', fontWeight: '800', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Penawaran Spesial Member
        </span>
        <h3 style={{ fontSize: '1.45rem', fontWeight: '800', marginTop: '6px', color: '#0f172a', letterSpacing: '-0.02em' }}>
          Diskon 15% untuk Pemesanan Berikutnya
        </h3>
        <p style={{ color: '#475569', fontSize: '0.92rem', marginTop: '5px' }}>
          Gunakan kode promo <strong style={{ color: '#0369a1' }}>TRIPIFY15</strong> saat checkout E-Ticket.
        </p>
      </div>
      <button onClick={handleCopy} className="btn-primary">
        {copied ? 'Kode Disalin ✓' : 'Salin TRIPIFY15'}
      </button>
    </div>
  );
}

export default PromoBanner;