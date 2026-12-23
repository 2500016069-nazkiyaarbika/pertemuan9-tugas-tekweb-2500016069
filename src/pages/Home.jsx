import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { fetchAllTickets } from '../services/ticketAPI';
import TicketCard from '../components/TicketCard';
import PromoBanner from '../components/PromoBanner';

function Home() {
  const [keyword, setKeyword] = useState('');
  const [popular, setPopular] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllTickets().then((data) => setPopular(data.slice(0, 6))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(keyword.trim() ? `/tickets?q=${encodeURIComponent(keyword.trim())}` : '/tickets');
  };

  return (
    <div>
      <section className="hero fade-up">
        <span className="hero-eyebrow">Curated Travel &amp; Booking Platform</span>
        <h1>
          Liburan Impian, <span className="serif-accent">Lebih Mudah</span> dalam Satu Klik
        </h1>
        <p>
          Temukan tiket wisata favorit, hotel pilihan, transportasi cepat, dan pengalaman terbaik dengan harga transparan.
        </p>

        <form onSubmit={handleSearch} className="hero-search">
          <input
            type="text"
            placeholder="Cari destinasi, hotel, Whoosh, atau Bali..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit" className="btn-primary">Cari Tiket</button>
        </form>
      </section>

      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <PromoBanner />
        </div>

        <h2 style={{ fontSize: '1.85rem', fontWeight: '800', marginBottom: '1.4rem', letterSpacing: '-0.02em' }}>
          Kategori Pilihan
        </h2>
        <div className="cat-grid">
          {[
            { label: 'Wisata', desc: 'Candi, pulau & atraksi ikonik' },
            { label: 'Hotel', desc: 'Resort, villa & hotel bintang 5' },
            { label: 'Transportasi', desc: 'Pesawat, Whoosh, Kereta & Shuttle' },
            { label: 'Experience', desc: 'Fine dining, spa & workshop' }
          ].map((item) => (
            <Link key={item.label} to={`/tickets?cat=${item.label}`} className="cat-card">
              <h3>{item.label}</h3>
              <p>{item.desc}</p>
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.6rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.85rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
            Pilihan Editor Minggu Ini
          </h2>
          <Link to="/tickets" style={{ color: '#0369a1', fontWeight: '700', fontSize: '0.92rem' }}>
            Lihat Semua 40 Katalog &rarr;
          </Link>
        </div>

        <div className="ticket-grid">
          {popular.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;