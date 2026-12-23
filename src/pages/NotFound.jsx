import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container fade-up" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <h1 style={{ fontSize: '5rem', fontWeight: '800', color: '#0284c7', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a', margin: '1rem 0 0.5rem' }}>
        Halaman Tidak Ditemukan
      </h2>
      <p style={{ color: '#475569', marginBottom: '2rem' }}>
        Alamat yang kamu tuju mungkin telah dipindahkan atau tidak tersedia.
      </p>
      <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFound;