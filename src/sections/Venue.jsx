
import invitation from '../data/invitation';

function Venue() {
  const { venue } = invitation;

  const address = `${venue.name}, ${venue.city}, ${venue.country}`;
  const encodedAddress = encodeURIComponent(address);

  const mapUrl = `https://www.google.com/maps?q=${encodedAddress}&z=15&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

  return (
    <section className="venue-sec" id="venue">
      <div className="eyebrow">Where</div>
      <div className="h-script">The venue</div>

      <div className="venue-name">{venue.name}</div>
      <div className="venue-addr">
        {venue.city}, {venue.country}
      </div>

      <div className="map-card">
<iframe
  src={mapUrl}
  title="Wedding venue map"
  loading="lazy"
  allowFullScreen
  referrerPolicy="no-referrer-when-downgrade"
/>
      </div>

      <div className="venue-btns">
        <a
          className="btn btn-sage"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M12 21s-7-6.3-7-11.5A7 7 0 0 1 19 9.5C19 14.7 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <span>Get directions</span>
        </a>
      </div>
    </section>
  );
}

export default Venue;
