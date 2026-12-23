import { Link } from 'react-router-dom';
import { formatRupiah } from '../services/ticketAPI';

function TicketCard({ ticket }) {
  const discount = Math.round(((ticket.originalPrice - ticket.price) / ticket.originalPrice) * 100);

  return (
    <div className="ticket-card fade-up">
      <div className="ticket-card-img-wrap">
        {discount > 0 && (
          <span className="ticket-discount-badge">-{discount}%</span>
        )}
        <img src={ticket.image} alt={ticket.name} />
      </div>

      <div className="ticket-card-body">
        <div className="ticket-meta">
          <span className="ticket-cat-badge">{ticket.category}</span>
          <span className="ticket-rating">
            ★ {ticket.rating} <span>({ticket.reviews})</span>
          </span>
        </div>

        <h3 className="ticket-title">{ticket.name}</h3>
        <p className="ticket-location">{ticket.location}</p>

        <div className="ticket-footer">
          <div>
            <span className="price-old">{formatRupiah(ticket.originalPrice)}</span>
            <span className="price-now">{formatRupiah(ticket.price)}</span>
          </div>
          <Link to={`/tickets/${ticket.id}`} className="btn-primary" style={{ padding: '9px 18px', fontSize: '0.82rem' }}>
            Detail
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TicketCard;