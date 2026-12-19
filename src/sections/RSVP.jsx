import { useState } from 'react';

function RSVP() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (!attendance) {
      setError('Please select your attendance.');
      return;
    }

    setError('');
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
    setError('');
  }

  return (
    <section className="rsvp" id="rsvp">
      <div className="eyebrow">Kindly reply</div>
      <div className="h-script">Will you join us?</div>

      <div className="rsvp-card">
        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate>
            <h3>RSVP</h3>
            <div className="by">
              Please reply at your earliest convenience
            </div>

            <div className="field">
              <label className="lab" htmlFor="rName">Your name</label>
              <input placeholder="Your full name"
                id="rName"
                name="name"
                autoComplete="name"
                maxLength="80"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="field">
              <span className="lab">Will you attend?</span>

              <div className="choice">
                <button
                  type="button"
                  className={attendance === 'yes' ? 'selected' : ''}
                  onClick={() => setAttendance('yes')}
                >
                  Joyfully accept
                </button>

                <button
                  type="button"
                  className={attendance === 'no' ? 'selected' : ''}
                  onClick={() => setAttendance('no')}
                >
                  Regretfully decline
                </button>
              </div>
            </div>

            <div className="field" id="noteField">
              <label className="lab" htmlFor="rNote">
                A message for the couple
              </label>
              <textarea placeholder="Optional"
                id="rNote"
                rows="2"
                maxLength="200"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>

            {error && <div className="r-err">{error}</div>}

            <button className="btn btn-sage" type="submit">
              Send reply
            </button>
          </form>
        ) : (
          <div className="rsvp-done">
            <img src="/images/seal-sprig.webp" alt="" />
            <p>
              Thank you, {name}. Your reply has been received.
            </p>
            <button
              className="again"
              type="button"
              onClick={resetForm}
            >
              Change my reply
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default RSVP;