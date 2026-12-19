
import { useEffect, useRef, useState } from 'react';

function Extras() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState('');
  const [error, setError] = useState('');

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const formatTime = (value) => {
    const mins = Math.floor(value / 60);
    const secs = value % 60;

    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
    }
  };

  const startRecording = async () => {
    setError('');

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError('Recording is not supported in this browser.');
      return;
    }

    try {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl('');
      }

      setSeconds(0);
      chunksRef.current = [];

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });

        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setRecording(false);
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      setError(
        err.name === 'NotAllowedError'
          ? 'Please allow microphone access in your browser.'
          : 'Could not start recording. Please try again.'
      );
    }
  };

  useEffect(() => {
    if (!recording) return;

    const timer = setInterval(() => {
      setSeconds((current) => {
        if (current >= 59) {
          stopRecording();
          return 60;
        }

        return current + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [recording]);

  useEffect(() => {
    return () => {
      if (recorderRef.current?.state === 'recording') {
        recorderRef.current.stop();
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const recordAgain = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl('');
    }

    startRecording();
  };

  return (
    <section className="extras" id="extras">
      <div className="eyebrow">Leave us a little love</div>
      <div className="h-script">Wishes & memories</div>

      <div className="ex-card" id="voiceCard">
        <div className="ex-head">
          <span className="ex-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </span>

          <div>
            <h4>Record a voice wish</h4>
            <p>Up to one minute. The couple will treasure it.</p>
          </div>
        </div>

        <div className="rec">
          <button
            className="rec-btn"
            type="button"
            aria-label={recording ? 'Stop recording' : 'Start recording'}
            onClick={recording ? stopRecording : startRecording}
          >
            {recording ? (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="7" y="7" width="10" height="10" rx="2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path
                  d="M5 11a7 7 0 0 0 14 0M12 18v3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            )}
          </button>

          <div className="wave">
            {Array.from({ length: 35 }, (_, i) => (
              <span key={i} />
            ))}
          </div>

          <div className="rec-time">
            <span>
              {recording
                ? 'Recording... Tap to stop'
                : audioUrl
                  ? 'Recording ready to play'
                  : 'Tap to start recording'}
            </span>
            <span>{formatTime(seconds)}</span>
          </div>

          {error && <p className="record-error">{error}</p>}

          {audioUrl && (
            <div className="rec-out">
              <audio controls playsInline src={audioUrl} />

              <input
                type="text"
                placeholder="Your name"
                maxLength="60"
              />

              <div className="rec-actions">
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={recordAgain}
                >
                  Record again
                </button>

                <button
                  className="btn btn-sage"
                  type="button"
                  disabled
                  title="A backend is needed to send recordings."
                >
                  Send
                </button>
              </div>

              <p className="record-note">
                Your recording is currently saved only in this browser.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="ex-card" id="photosCard">
        <div className="ex-head">
          <span className="ex-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="5" width="18" height="15" rx="3" />
              <circle cx="12" cy="12.5" r="3.5" />
              <path d="M8 5l1.5-2h5L16 5" />
            </svg>
          </span>

          <div>
            <h4>Share your photos</h4>
            <p>Upload the moments you capture on the day.</p>
          </div>
        </div>

        <div className="field">
          <input
            type="text"
            placeholder="Your name"
            maxLength="60"
          />
        </div>

        <label className="drop">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
          />

          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 16V4M7 9l5-5 5 5" />
            <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>

          <span className="d-t">Choose photos</span>
          <span className="d-h">JPG · PNG · WEBP</span>
        </label>

        <div className="p-note">
          Your photos go privately to the couple. Only they can see them.
        </div>
      </div>
    </section>
  );
}

export default Extras;
