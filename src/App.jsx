
import { useState } from 'react';
import './App.css';
import Collage from './sections/Collage';
import Countdown from './components/Countdown';
import invitation from './data/invitation';
import Timeline from './sections/Timeline';
import Venue from './sections/Venue';
import DressCode from './sections/DressCode';
import RSVP from './sections/RSVP';
import Extras from './sections/Extras';
import Closing from './sections/Closing';

function App() {
  const [opening, setOpening] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const [collageReady, setCollageReady] = useState(false);

  function openInvite() {
    if (opening) return;

    setOpening(true);

    // Original collage entrance timing
    setTimeout(() => {
      setCollageReady(true);
    }, 1350);

    // Fade the cover, but keep it mounted during the transition
    setTimeout(() => {
      setCoverGone(true);
    }, 1300);

    // Remove it only after the fade finishes
    setTimeout(() => {
      // The cover is hidden through CSS before removal.
      // This timeout keeps the original transition duration.
      setCoverRemoved(true);
    }, 2000);
  }

  const [coverRemoved, setCoverRemoved] = useState(false);

  return (
    <div className="invitation">
      {!coverRemoved && (
        <div
          className={`cover ${opening ? 'opening' : ''} ${coverGone ? 'gone' : ''}`}
          id="coverScreen"
          onClick={openInvite}
        >
          <div className="paper paper-bg"></div>

          <div className="cover-inner">
            <div className="cover-eyebrow">{invitation.labels.invitation}</div>

            <div className="cover-names">
<span>{invitation.groom}</span>
<span className="amp">&</span>
<span>{invitation.bride}</span>
            </div>

            <div className="env-wrap">
<img className="env" src={invitation.photos.envelope} alt="" />

              <button
                className="seal"
                type="button"
                aria-label="Open invitation"
                onClick={(event) => {
                  event.stopPropagation();
                  openInvite();
                }}
              >
                <img src={invitation.photos.seal} alt="" />
              </button>
            </div>

            <div className="cover-hint">
              <i></i>
              <span>Tap the seal to open</span>
              <i></i>
            </div>
          </div>
        </div>
      )}

<main className="stage paper-bg">
<Collage play={collageReady} />
<Countdown />
<Timeline />
<Venue />
<DressCode />
<RSVP />
<Extras />
<Closing />
</main>
    </div>
  );
}

export default App;
