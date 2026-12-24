import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';

// Simple popup form for "BESPOKE CALL" button
export default function CallModal({ onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setDone(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close popup">
          <X size={20} />
        </button>

        {done ? (
          <div className="modal-done">
            <CheckCircle size={44} color="#6353a3" />
            <h3>Call Requested!</h3>
            <p>Thanks {name}, our fitness coach will call you at {phone} soon.</p>
            <button className="btn-solid" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3>Book a Bespoke Call</h3>
            <p className="modal-sub">
              Leave your details and a trainer will reach out with a custom plan.
            </p>
            <label>
              Your Name
              <input
                type="text"
                placeholder="Alex Carter"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Phone or Email
              <input
                type="text"
                placeholder="+1 555 234 5678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn-solid">
              Request Call
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
