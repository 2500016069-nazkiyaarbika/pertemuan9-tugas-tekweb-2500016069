function About() {
  return (
    <div className="container fade-up" style={{ maxWidth: '820px' }}>
      <div className="clean-panel">
        <span className="hero-eyebrow" style={{ marginBottom: '1.25rem' }}>
          Tentang Aplikasi
        </span>

        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            color: '#0f172a',
            marginBottom: '1rem',
            textTransform: 'lowercase'
          }}
        >
          tripify<span style={{ color: '#0284c7' }}>.</span>
        </h1>

        <p style={{ lineHeight: 1.85, color: '#334155', fontSize: '1rem', marginBottom: '2rem' }}>
          <strong style={{ color: '#0f172a' }}>tripify.</strong> adalah platform pemesanan tiket wisata, hotel, transportasi, dan <em>experience</em> berbasis Single Page Application (SPA) yang dibangun menggunakan React dan React Router DOM untuk Praktikum 12: Routing dan Navigasi di React.
        </p>

        <div
          style={{
            borderTop: '1px solid rgba(15, 23, 42, 0.08)',
            paddingTop: '1.5rem',
            marginBottom: '1.5rem'
          }}
        >
          <h3 style={{ color: '#0369a1', fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>
            Identitas Pengembang
          </h3>
          <p style={{ color: '#0f172a', fontSize: '1.08rem', fontWeight: '700', marginBottom: '4px' }}>
            Nazkiya Arbika Syifa Rajabi
          </p>
          <p style={{ color: '#475569', fontSize: '0.93rem', marginBottom: '2px' }}>
            NIM: 2500016069
          </p>
          <p style={{ color: '#475569', fontSize: '0.93rem' }}>
            Praktikum Teknologi Web — Universitas Ahmad Dahlan
          </p>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(15, 23, 42, 0.08)',
            paddingTop: '1.5rem'
          }}
        >
          <h3 style={{ color: '#0369a1', fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.75rem' }}>
            Teknologi yang Digunakan
          </h3>
          <ul style={{ paddingLeft: '1.25rem', lineHeight: 2.1, color: '#334155', fontSize: '0.95rem' }}>
            <li>React + Vite (Component-Based Architecture)</li>
            <li>
              React Router DOM (<code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, <code>Outlet</code>, <code>NavLink</code>, <code>useParams</code>, <code>useNavigate</code>)
            </li>
            <li>JSONPlaceholder REST API (40 item katalog terkurasi)</li>
            <li>LocalStorage Persistence untuk fitur E-Ticket (Pesanan Saya)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;