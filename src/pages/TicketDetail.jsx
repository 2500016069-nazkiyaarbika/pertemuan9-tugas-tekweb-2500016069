import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchTicketById, formatRupiah, saveBooking } from '../services/ticketAPI';

function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedPkgIndex, setSelectedPkgIndex] = useState(0);
  const [visitDate, setVisitDate] = useState('2026-12-28');
  const [qty, setQty] = useState(1);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  // Data Pemesan Lengkap
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [bookingCode, setBookingCode] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchTicketById(id)
      .then((data) => {
        setTicket(data);
        setLoading(false);
      })
      .catch(() => {
        setTicket(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '6rem', color: '#0369a1' }}><h3>Memuat detail...</h3></div>;
  if (!ticket) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h2>Item tidak ditemukan</h2>
        <button onClick={() => navigate('/tickets')} className="btn-primary" style={{ marginTop: '1.25rem' }}>
          Kembali ke Eksplorasi
        </button>
      </div>
    );
  }

  const activePkg = ticket.packages[selectedPkgIndex] || ticket.packages[0];
  const unitPrice = ticket.price + activePkg.extraPrice;
  const subtotal = unitPrice * qty;
  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'TRIPIFY15') {
      setPromoApplied(true);
    } else {
      alert('Kode promo tidak valid! Gunakan kode: TRIPIFY15');
      setPromoApplied(false);
    }
  };

  const handleBook = (e) => {
    e.preventDefault();
    const code = `TPF-${Math.floor(100000 + Math.random() * 900000)}`;
    saveBooking({
      code,
      ticketId: ticket.id,
      ticketName: ticket.name,
      category: ticket.category,
      location: ticket.location,
      image: ticket.image,
      packageName: activePkg.name,
      visitDate,
      qty,
      buyerName,
      buyerEmail,
      buyerPhone,
      status: 'Terkonfirmasi',
      total,
      bookedAt: new Date().toLocaleDateString('id-ID')
    });
    setBookingCode(code);
  };

  return (
    <div className="container fade-up" style={{ maxWidth: '1080px' }}>
      <p style={{ marginBottom: '1.25rem', color: '#64748b', fontSize: '0.9rem' }}>
        <Link to="/tickets" style={{ color: '#0369a1', fontWeight: '600' }}>Eksplorasi</Link> {' / '} {ticket.name}
      </p>

      <img
        src={ticket.image}
        alt={ticket.name}
        style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '22px', marginBottom: '2rem', boxShadow: '0 16px 36px -12px rgba(15,23,42,0.16)' }}
      />

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="clean-panel" style={{ flex: '1 1 480px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
            <span className="ticket-cat-badge">{ticket.category}</span>
            <span className="ticket-rating">★ {ticket.rating} <span>({ticket.reviews} ulasan)</span></span>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>• {ticket.duration}</span>
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '0.4rem' }}>{ticket.name}</h1>
          <p style={{ color: '#475569', marginBottom: '1.5rem' }}>{ticket.location}</p>
          <p style={{ lineHeight: 1.8, color: '#334155', marginBottom: '2rem' }}>{ticket.description}</p>

          <h3 style={{ marginBottom: '0.85rem', fontSize: '1.1rem', fontWeight: '700' }}>Fasilitas Termasuk</h3>
          <ul style={{ paddingLeft: '1.25rem', lineHeight: 2.1, color: '#475569', marginBottom: '2rem' }}>
            {ticket.facilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3 style={{ marginBottom: '0.85rem', fontSize: '1.1rem', fontWeight: '700' }}>Pilih Paket / Kelas</h3>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {ticket.packages.map((pkg, idx) => (
              <button
                key={pkg.name}
                type="button"
                onClick={() => setSelectedPkgIndex(idx)}
                className={`pkg-btn ${selectedPkgIndex === idx ? 'active' : ''}`}
              >
                <div style={{ fontWeight: '700' }}>{pkg.name}</div>
                <div style={{ fontSize: '0.86rem', color: '#0369a1', fontWeight: '700', marginTop: '3px' }}>
                  {formatRupiah(ticket.price + pkg.extraPrice)}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="clean-panel" style={{ flex: '1 1 350px' }}>
          {bookingCode ? (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div style={{ fontSize: '2.6rem', color: '#16a34a', marginBottom: '0.5rem' }}>✓</div>
              <h3 style={{ color: '#15803d', fontWeight: '800', marginBottom: '0.4rem' }}>Pemesanan Berhasil!</h3>
              <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '1rem' }}>
                E-Ticket telah dikirim ke <strong>{buyerEmail}</strong>
              </p>
              <div style={{ background: '#e0f2fe', color: '#0369a1', padding: '14px', borderRadius: '12px', fontWeight: '800', fontSize: '1.25rem', marginBottom: '1.5rem', letterSpacing: '0.06em' }}>
                {bookingCode}
              </div>
              <button onClick={() => navigate('/bookings')} className="btn-primary" style={{ width: '100%' }}>
                Lihat di Pesanan Saya
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook}>
              <h3 style={{ marginBottom: '1.25rem', fontSize: '1.3rem', fontWeight: '800' }}>Data Pemesan &amp; Reservasi</h3>

              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Nama Lengkap</label>
              <input
                type="text"
                required
                className="input-light"
                placeholder="Contoh: Nazkiya Arbika"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                style={{ width: '100%', marginBottom: '12px' }}
              />

              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Email (untuk E-Ticket)</label>
              <input
                type="email"
                required
                className="input-light"
                placeholder="nama@email.com"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                style={{ width: '100%', marginBottom: '12px' }}
              />

              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Nomor Telepon / WhatsApp</label>
              <input
                type="tel"
                required
                className="input-light"
                placeholder="08xxxxxxxxxx"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                style={{ width: '100%', marginBottom: '12px' }}
              />

              <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <div style={{ flex: 2 }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Tanggal</label>
                  <input
                    type="date"
                    required
                    className="input-light"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Jumlah</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    className="input-light"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>

              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '600', color: '#334155', marginBottom: '5px' }}>Kode Promo (TRIPIFY15)</label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem' }}>
                <input
                  type="text"
                  className="input-light"
                  placeholder="TRIPIFY15"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button type="button" onClick={handleApplyPromo} className="btn-primary" style={{ padding: '10px 16px' }}>
                  Pakai
                </button>
              </div>

              <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '14px', marginBottom: '1.35rem', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: '#64748b' }}>Subtotal ({qty}x)</span>
                  <span style={{ fontWeight: '600' }}>{formatRupiah(subtotal)}</span>
                </div>
                {promoApplied && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16a34a', marginBottom: '6px', fontWeight: '600' }}>
                    <span>Diskon (15%)</span>
                    <span>- {formatRupiah(discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '1.18rem', marginTop: '10px', color: '#0369a1' }}>
                  <span>Total Bayar</span>
                  <span>{formatRupiah(total)}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Konfirmasi Pemesanan
              </button>
            </form>
          )}
        </div>
      </div>

      <button onClick={() => navigate(-1)} className="btn-ghost" style={{ marginTop: '2.5rem' }}>
        &larr; Kembali
      </button>
    </div>
  );
}

export default TicketDetail;