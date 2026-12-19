function DressCode() {
  const colors = [
    '#7c8a6a',
    '#c9d0bb',
    '#f8f4ec',
    '#d8c39a',
    '#b49a6a',
  ];

  return (
    <section className="dress" id="dress">
      <div className="eyebrow">Dress code</div>
      <div className="h-script">Garden formal</div>

      <div className="pal-wrap">
        <div className="swatches">
          {colors.map((color, index) => (
            <div
              className="swatch"
              key={index}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <p className="lead">
        Soft sage, ivory and champagne tones, and comfortable shoes for dancing on the grass.
      </p>
    </section>
  );
}

export default DressCode;