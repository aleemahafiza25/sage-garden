import invitation from '../data/invitation';
function Collage({ play }) {
    const { groom, bride, weddingDate, venue, labels } = invitation;

  const monthName = new Date(
    weddingDate.year,
    weddingDate.month - 1
  ).toLocaleString('en-US', { month: 'long' });

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleSectionKeyDown = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      scrollToSection(id);
    }
  };

  return (
    <section className="collage-sec">
      <div className={`collage ${play ? 'play' : ''}`} id="collage">

        {/* Landscape background */}
        <svg
          className="pc bg"
          viewBox="0 0 736 1308"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f1f2ee" />
              <stop offset=".55" stopColor="#e2e5de" />
              <stop offset="1" stopColor="#d2d7cc" />
            </linearGradient>
            <filter id="sgSoft">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>

          <rect width="736" height="1308" fill="url(#sgSky)" />
          <path
            filter="url(#sgSoft)"
            fill="#d6dad2"
            d="M0 420 L70 330 L130 370 L220 250 L300 330 L380 280 L470 210 L560 300 L640 240 L736 310 V860 H0Z"
          />
          <path
            filter="url(#sgSoft)"
            fill="#c9cec3"
            d="M0 560 L110 470 L200 520 L320 430 L430 500 L540 440 L640 500 L736 450 V900 H0Z"
          />
          <path fill="#aab296" d="M0 770 C140 720 270 760 400 735 S620 700 736 725 V1308 H0Z" />
          <path fill="#8b9576" d="M0 860 C120 820 250 858 380 836 S600 792 736 820 V1308 H0Z" />
          <path fill="#6f7a5b" d="M0 990 C160 950 300 1000 460 972 S650 925 736 952 V1308 H0Z" />
          <path fill="#5a6447" d="M0 1130 C200 1092 380 1150 560 1112 S700 1094 736 1102 V1308 H0Z" />
          <path fill="#4a5339" d="M0 1240 C180 1215 400 1262 736 1222 V1308 H0Z" />
        </svg>

        {/* Envelope flap */}
        <svg
          className="pc env-top"
          style={{
            "--x": 92, "--y": -30, "--w": 330, "--h": 250,
            "--r": "-14deg", "--fx": "-60px", "--fy": "-90px",
            "--fr": "-12deg", "--d": ".15s"
          }}
          viewBox="0 0 330 250"
          aria-hidden="true"
        >
          <polygon points="10,112 165,8 320,112" fill="#e3dccd" stroke="#cfc7b6" />
          <rect x="10" y="112" width="310" height="134" fill="#d8d0bf" />
          <polygon points="10,112 150,190 10,246" fill="#cfc6b3" />
          <polygon points="320,112 180,190 320,246" fill="#d2c9b7" />
          <polygon points="10,246 165,160 320,246" fill="#e0d8c8" />
        </svg>

        {/* Three-photo strip */}
        <div
          className="pc strip"
          style={{
            "--x": 205, "--y": 22, "--w": 134, "--h": 330,
            "--r": "-17deg", "--fx": "-40px", "--fy": "-160px",
            "--fr": "-14deg", "--d": ".32s"
          }}
        >
{invitation.photos.strip.map((photo, index) => (
  <img src={photo} alt="" key={index} />
))}
        </div>

        {/* Anthurium */}
        <img
          className="pc sway"
          src="/images/c-anthurium-left.webp"
          alt=""
          style={{
            "--x": 318, "--y": -34, "--w": 160, "--h": 104,
            "--r": "166deg", "--fy": "-90px", "--fr": "30deg",
            "--d": "1.2s"
          }}
        />

        {/* Date card */}
        <div
          className="pc date-card collage-link"
          onClick={() => scrollToSection('countdown')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'countdown')}
          role="link"
          tabIndex={0}
          style={{
            "--x": 400, "--y": 85, "--w": 280, "--h": 360,
            "--r": "3.5deg", "--fx": "120px", "--fy": "-80px",
            "--fr": "14deg", "--d": ".25s"
          }}
        >
          <svg className="frame" viewBox="0 0 236 316" preserveAspectRatio="none">
            <path
              d="M14 0H222A14 14 0 0 0 236 14V302A14 14 0 0 0 222 316H14A14 14 0 0 0 0 302V14A14 14 0 0 0 14 0Z"
              fill="none"
              stroke="#6a5a52"
              strokeWidth="1.3"
            />
          </svg>
          <div className="dc-in">
<span className="dd fit1">{weddingDate.day}</span>
<span className="mm fit1">{monthName}</span>
<span className="yy fit1">{weddingDate.year}</span>
          </div>
        </div>

        {/* Lace invitation */}
        <div
          className="pc lace"
          style={{
            "--x": 58, "--y": 358, "--w": 360, "--h": 440,
            "--r": "-2deg", "--fs": ".55", "--fr": "-10deg",
            "--d": ".05s"
          }}
        >
<svg
  className="lace-art"
  viewBox="-180 -220 360 440"
  aria-hidden="true"
>
  <defs>
    <mask
      id="sgLaceMask"
      maskUnits="userSpaceOnUse"
      x="-200"
      y="-240"
      width="400"
      height="480"
    >
      <ellipse rx="168" ry="208" fill="white" />

      <g fill="white">
        {Array.from({ length: 70 }, (_, i) => {
          const t = (i / 70) * Math.PI * 2;
          return (
            <circle
              key={`scallop-${i}`}
              cx={168 * Math.cos(t)}
              cy={208 * Math.sin(t)}
              r="9.5"
            />
          );
        })}
      </g>

      <g fill="black">
        {Array.from({ length: 70 }, (_, i) => {
          const t = ((i + 0.5) / 70) * Math.PI * 2;
          return (
            <circle
              key={`outer-hole-${i}`}
              cx={168 * 0.985 * Math.cos(t)}
              cy={208 * 0.985 * Math.sin(t)}
              r="2.6"
            />
          );
        })}

        {Array.from({ length: 48 }, (_, i) => {
          const t = (i / 48) * Math.PI * 2;
          const x = 168 * 0.9 * Math.cos(t);
          const y = 208 * 0.9 * Math.sin(t);
          const a = Math.atan2(
            208 * Math.cos(t),
            -168 * Math.sin(t)
          ) * 180 / Math.PI;

          return (
            <g key={`oval-hole-${i}`}>
              <ellipse
                cx={x}
                cy={y}
                rx="9"
                ry="5"
                transform={`rotate(${a + 90} ${x} ${y})`}
              />
              <circle
                cx={168 * 0.9 * Math.cos(t + Math.PI / 48)}
                cy={208 * 0.9 * Math.sin(t + Math.PI / 48)}
                r="3"
              />
            </g>
          );
        })}

        {Array.from({ length: 40 }, (_, i) => {
          const t = ((i + 0.25) / 40) * Math.PI * 2;
          const x = 168 * 0.815 * Math.cos(t);
          const y = 208 * 0.815 * Math.sin(t);
          const a = Math.atan2(
            208 * Math.cos(t),
            -168 * Math.sin(t)
          ) * 180 / Math.PI;

          return (
            <path
              key={`diamond-${i}`}
              d="M0 -7 L5 0 L0 7 L-5 0Z"
              transform={`translate(${x} ${y}) rotate(${a})`}
            />
          );
        })}

        {Array.from({ length: 64 }, (_, i) => {
          const t = (i / 64) * Math.PI * 2;
          return (
            <circle
              key={`inner-hole-${i}`}
              cx={168 * 0.755 * Math.cos(t)}
              cy={208 * 0.755 * Math.sin(t)}
              r="2.4"
            />
          );
        })}

        {Array.from({ length: 110 }, (_, i) => {
          const t = (i / 110) * Math.PI * 2;
          return (
            <circle
              key={`fine-hole-${i}`}
              cx={168 * 0.715 * Math.cos(t)}
              cy={208 * 0.715 * Math.sin(t)}
              r="1.1"
            />
          );
        })}
      </g>
    </mask>
  </defs>

  <rect
    x="-200"
    y="-240"
    width="400"
    height="480"
    fill="#fdfcf8"
    mask="url(#sgLaceMask)"
  />

  <g fill="none" stroke="#e7e2d6" strokeWidth="1">
    {Array.from({ length: 48 }, (_, i) => {
      const t = (i / 48) * Math.PI * 2;
      const x = 168 * 0.9 * Math.cos(t);
      const y = 208 * 0.9 * Math.sin(t);
      const a = Math.atan2(
        208 * Math.cos(t),
        -168 * Math.sin(t)
      ) * 180 / Math.PI;

      return (
        <ellipse
          key={`relief-${i}`}
          cx={x}
          cy={y}
          rx="12"
          ry="7.5"
          transform={`rotate(${a + 90} ${x} ${y})`}
        />
      );
    })}
  </g>

  <ellipse
    rx={168 * 0.69}
    ry={208 * 0.69}
    fill="none"
    stroke="#e4ded1"
    strokeWidth="1.4"
  />

  <ellipse
    rx={168 * 0.665}
    ry={208 * 0.665}
    fill="#fefdfb"
  />
</svg>
          <div className="lace-in">
            <div className="li-top">
              Wedding<br />invitation
            </div>
            <div className="ln">
<span className="nm fit1">{groom}</span>
<span className="amp">&</span>
<span className="nm fit1">{bride}</span>
            </div>
          </div>
        </div>

        {/* Left bouquet */}
        <img
          className="pc sway"
          src="/images/c-bouquet-left.webp"
          alt=""
          style={{
            "--x": 18, "--y": 232, "--w": 194, "--h": 288,
            "--fx": "-120px", "--fr": "-14deg", "--fs": ".8",
            "--d": "1s"
          }}
        />

        {/* Venue clover */}
        <div
          className="pc clover collage-link"
          onClick={() => scrollToSection('venue')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'venue')}
          role="link"
          tabIndex={0}
          style={{
            "--x": 342, "--y": 392, "--w": 230, "--h": 220,
            "--r": "8deg", "--fs": ".3", "--fr": "-40deg",
            "--d": ".55s"
          }}
        >
          <svg viewBox="0 0 230 220" aria-hidden="true">
            {/* Outer clover */}
            <g fill="#8e9670">
              <circle cx="74" cy="70" r="64" />
              <circle cx="156" cy="66" r="64" />
              <circle cx="158" cy="150" r="64" />
              <circle cx="74" cy="154" r="64" />
              <rect x="60" y="56" width="112" height="108" />
            </g>

            {/* Inset outlines */}
            <g fill="none" stroke="#e9e4d2" strokeWidth="1.3">
              <circle cx="74" cy="70" r="55" />
              <circle cx="156" cy="66" r="55" />
              <circle cx="158" cy="150" r="55" />
              <circle cx="74" cy="154" r="55" />
            </g>

            {/* Inner clover fill */}
            <g fill="#8e9670">
              <circle cx="74" cy="70" r="54.3" />
              <circle cx="156" cy="66" r="54.3" />
              <circle cx="158" cy="150" r="54.3" />
              <circle cx="74" cy="154" r="54.3" />
              <rect x="70" y="66" width="92" height="92" />
            </g>
          </svg>
          <div className="clv-in">
<span className="c-sm">{venue.type}</span>
<span className="c-hall">{venue.name}</span>
<span className="c-sm">
  {venue.city}, {venue.country}
</span>
          </div>
        </div>

        {/* Details card */}
        <div
          className="pc details collage-link"
          onClick={() => scrollToSection('dress')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'timeline')}
          role="link"
          tabIndex={0}
          style={{
            "--x": 392, "--y": 826, "--w": 258, "--h": 428,
            "--r": "-2deg", "--fx": "140px", "--fy": "60px",
            "--fr": "10deg", "--d": ".6s"
          }}
        >
          <svg className="torn" viewBox="0 0 230 350" preserveAspectRatio="none">
            <rect x="6" y="6" width="218" height="338" fill="#f7f3ea" />
          </svg>
<div className="det-in">
  <span className="d-sm">{labels.tapToView}</span>
  <span className="d-big fit1">Wedding</span>
  <span className="d-scr fit1">details</span>
</div>
        </div>

        {/* Venue photograph */}
        <figure
          className="pc pola-c collage-link"
          onClick={() => scrollToSection('venue')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'venue')}
          role="link"
          tabIndex={0}
          aria-label="View wedding venue"
          style={{
            "--x": 400, "--y": 575, "--w": 210, "--h": 262,
            "--r": "6deg", "--fx": "160px", "--fr": "18deg",
            "--d": ".72s"
          }}
        >
          <img src="/images/p-venue.webp" alt="" />
          <figcaption>{labels.location}</figcaption>
        </figure>

        {/* Right bouquet */}
        <img
          className="pc sway"
          src="/images/c-bouquet-right.webp"
          alt=""
          style={{
            "--x": 525, "--y": 420, "--w": 197, "--h": 302,
            "--fx": "120px", "--fr": "12deg", "--fs": ".8",
            "--d": "1.1s"
          }}
        />

        {/* Ring tray */}
        <img
          className="pc"
          src="/images/c-tray.webp"
          alt=""
          style={{
            "--x": 38, "--y": 745, "--w": 358, "--h": 353,
            "--r": "28deg", "--fx": "-160px", "--fy": "40px",
            "--fr": "-40deg", "--d": ".38s"
          }}
        />

        {/* RSVP envelope */}
        <div
          className="pc envelope collage-link"
          onClick={() => scrollToSection('rsvp')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'rsvp')}
          role="link"
          tabIndex={0}
          style={{
            "--x": 89, "--y": 812, "--w": 300, "--h": 206,
            "--r": "-6deg", "--fx": "-120px", "--fy": "-60px",
            "--fr": "-18deg", "--d": ".62s"
          }}
        >
          <img
            className="envelope-art"
            src="/images/envelope-cream.webp"
            alt=""
          />
          <img
            className="env-seal"
            src="/images/seal-heart.webp"
            alt=""
          />
          <span className="rsvp-s">{labels.rsvp}</span>
          <span className="rsvp-tap">{labels.tapToOpen}</span>
        </div>

        {/* Lower flower */}
        <img
          className="pc sway"
          src="/images/c-anthurium-left.webp"
          alt=""
          style={{
            "--x": 28, "--y": 738, "--w": 160, "--h": 104,
            "--fx": "-90px", "--fr": "-30deg", "--d": "1.15s"
          }}
        />

        {/* Story photo */}
        <figure
          className="pc pola-c story-pola collage-link"
          onClick={() => scrollToSection('story')}
          onKeyDown={(event) => handleSectionKeyDown(event, 'story')}
          role="link"
          tabIndex={0}
          aria-label="View our story"
          style={{
            "--x": 96, "--y": 1018, "--w": 206, "--h": 240,
            "--r": "-10deg", "--fx": "-80px", "--fy": "160px",
            "--fr": "-14deg", "--d": ".85s"
          }}
        >
          <img src="/images/p-story.webp" alt="" />
          <figcaption>
            <span className="scr">{labels.story.split(' ')[0]}</span>
{' '}{labels.story.split(' ').slice(1).join(' ')}
          </figcaption>
        </figure>

        {/* Bottom flowers and rings */}
        <img
          className="pc sway"
          src="/images/c-flowers-bottom.webp"
          alt=""
          style={{
            "--x": 272, "--y": 1025, "--w": 138, "--h": 230,
            "--fy": "120px", "--fs": ".7", "--d": "1.05s"
          }}
        />

        <img
          className="pc rings"
          src="/images/c-rings-plate.webp"
          alt=""
          style={{
            "--x": 470, "--y": 1108, "--w": 167, "--h": 164,
            "--fx": "200px", "--fr": "220deg", "--d": "1.25s"
          }}
        />

      </div>
    </section>
  );
}

export default Collage;
