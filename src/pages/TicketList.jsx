import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchAllTickets } from '../services/ticketAPI';
import TicketCard from '../components/TicketCard';

function TicketList() {
  const [searchParams] = useSearchParams();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || 'Semua');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    fetchAllTickets()
      .then((data) => {
        setTickets(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const categories = ['Semua', 'Wisata', 'Hotel', 'Transportasi', 'Experience'];

  const filteredTickets = tickets
    .filter((ticket) => {
      const matchSearch =
        ticket.name.toLowerCase().includes(search.toLowerCase()) ||
        ticket.location.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'Semua' || ticket.category === category;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return 0;
    });

  if (loading) return <div style={{ textAlign: 'center', padding: '6rem', color: '#f0d78c' }}><h3>Memuat 40 katalog dari API...</h3></div>;
  if (error) return <div style={{ textAlign: 'center', padding: '6rem', color: '#fca5a5' }}><h3>Error: {error}</h3></div>;

  return (
    <div className="container fade-up">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>Eksplorasi Katalog</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Menampilkan {filteredTickets.length} pilihan terbaik untuk perjalananmu.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem', alignItems: 'center' }}>
        <input
          type="text"
          className="input-light"
          placeholder="Cari nama destinasi, hotel, kota, atau transportasi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: '1 1 280px' }}
        />
        <select
          className="select-light"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Urutkan: Rekomendasi</option>
          <option value="price-asc">Harga Termurah</option>
          <option value="price-desc">Harga Termahal</option>
          <option value="rating-desc">Rating Tertinggi</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`filter-pill ${category === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredTickets.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', padding: '3rem' }}>
          Tidak ada item yang cocok dengan pencarianmu.
        </p>
      ) : (
        <div className="ticket-grid">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
}

export default TicketList;