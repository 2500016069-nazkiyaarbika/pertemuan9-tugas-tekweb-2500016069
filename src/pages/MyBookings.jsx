import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSavedBookings, deleteBooking, formatRupiah } from '../services/ticketAPI';

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(getSavedBookings());
  }, []);

  const handleCancel = (code) => {
    if (window.confirm(`Batalkan reservasi dengan kode ${code}?`)) {
      setBookings(deleteBooking(code));
    }
  };

  return (
    <div className="container fade-up" style={{ maxWidth: '960px' }}>
      <h1 style={{ fontSize: '2.25rem', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '0.4rem' }}>
        Pesanan Saya
      </h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>
        Daftar E-Ticket aktif dan riwayat pemesanan kamu.
      </p>

      {bookings.length === 0 ? (
        <div className="clean-panel" style={{ textAlign: 'center', padding: '4.5rem 2rem' }}>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.5rem' }}>Belum ada reservasi</h3>
          <p style={{ color: '#64748b', marginBottom: '1.75rem' }}>
            Mulai rencanakan perjalananmu dengan menjelajahi 40 katalog pilihan kami.
          </p>
          <Link to="/tickets" className="btn-primary">Eksplorasi Sekarang</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {bookings.map((b) => (
            <div key={b.code} className="clean-panel" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center', padding: '1.35rem' }}>
              <img src={b.image} alt={b.ticketName} style={{ width: '165px', height: '120px', objectFit: 'cover', borderRadius: '14px' }} />
              <div style={{ flex: 1, minWidth: '240px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span className="ticket-cat-badge">{b.code}</span>
                  <span className="status-badge">{b.status || 'Terkonfirmasi'}</span>
                </div>
                <h3 style={{ fontSize: '1.18rem', fontWeight: '700', marginBottom: '4px' }}>{b.ticketName}</h3>
                <p style={{ fontSize: '0.86rem', color: '#475569' }}>
                  Paket: <strong>{b.packageName}</strong> • {b.qty}x • Tanggal: {b.visitDate}
                </p>
                <div style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '6px', lineHeight: 1.6 }}>
                  Pemesan: <strong style={{ color: '#0f172a' }}>{b.buyerName}</strong>
                  {b.buyerEmail && <> • {b.buyerEmail}</>}
                  {b.buyerPhone && <> • {b.buyerPhone}</>}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Total Pembayaran</p>
                <p style={{ fontWeight: '800', color: '#0369a1', fontSize: '1.2rem', marginBottom: '10px' }}>
                  {formatRupiah(b.total)}
                </p>
                <button onClick={() => handleCancel(b.code)} className="btn-danger">
                  Batalkan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;