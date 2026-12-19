
import invitation from '../data/invitation';

function Closing() {
  const { groom, bride, weddingDate, photos } = invitation;

  const date = new Date(
    weddingDate.year,
    weddingDate.month - 1,
    weddingDate.day
  );

  const formattedDate = date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="closing" id="closing">
      <img
        className="plate"
        src="/images/c-rings-plate.webp"
        alt="Wedding rings"
      />

      <div className="h-script">
        We can’t wait to celebrate with you
      </div>

      <div className="c-names">
        <span className="nm">{groom}</span>
        <span className="amp">&</span>
        <span className="nm">{bride}</span>
      </div>

<div className="foot">
  {formattedDate}
</div>

<a
  className="made-by"
  href="https://www.instagram.com/vows_invitation/"
  target="_blank"
  rel="noopener noreferrer"
>
  Created with love by <span>Vows Invitation</span>
</a>
    </section>
  );
}

export default Closing;
