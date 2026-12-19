function Timeline() {
  const events = [
    {
      time: "6:00 PM",
      name: "Ceremony",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="14" r="5" />
          <circle cx="15" cy="14" r="5" />
          <path d="M10 5l2-2 2 2" />
        </svg>
      ),
    },
    {
      time: "7:00 PM",
      name: "Cocktails",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12l-1 6a5 5 0 0 1-10 0L6 3zM12 14v6M8 21h8" />
        </svg>
      ),
    },
    {
      time: "8:00 PM",
      name: "Dinner",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 3v7a2 2 0 0 0 4 0V3M6 10v11M16 3c-2 2-2 6 0 8v10" />
        </svg>
      ),
    },
    {
      time: "9:30 PM",
      name: "First dance & party",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="timeline-sec paper-bg" id="schedule">
      <div className="eyebrow">The day</div>
      <div className="h-script">Order of the day</div>

      <div className="timeline">
        {events.map((event, index) => (
          <div className={`tl reveal ${index ? `d${index}` : ""}`} key={event.name}>
            <span className="t">{event.time}</span>
            <span className="ic">{event.icon}</span>
            <span className="n">{event.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;