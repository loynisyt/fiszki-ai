import React, { useState, useEffect } from 'react';

const FlashcardForm = ({ onGenerate, loading, error, initialMaterial }) => {
  // Local state for the form inputs
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(6);
  const [material, setMaterial] = useState('');

  // 2. Dodaj ten useEffect - to on wpisuje dane z localStorage do pola tekstowego
  useEffect(() => {
    if (initialMaterial) {
      setMaterial(initialMaterial);
    }
  }, [initialMaterial]);

  const handleSubmit = () => {
    if (topic) {
      onGenerate(topic, material, count);
    }
  };

  return (
    <div className="box neon-box">
      <div className="field">
        <label className="label has-text-grey-light">Topic</label>
        <div className="control">
          <input 
            className="input is-neon" 
            type="text" 
            placeholder="e.g. React Hooks" 
            value={topic} 
            onChange={(e) => setTopic(e.target.value)} 
          />
        </div>
      </div>

      <div className="field">
        <label className="label has-text-grey-light">Flashcard Count</label>
        <div className="control">
          <div className="select is-fullwidth is-neon">
            <select 
              value={count} 
              onChange={(e) => setCount(e.target.value)}
            >
              <option value={6}>6 Cards</option>
              <option value={8}>8 Cards</option>
              <option value={9}>9 Cards</option>
            </select>
          </div>
        </div>
      </div>

      <div className="field">
        <label className="label has-text-grey-light">Context Material (Optional)</label>
        <div className="control">
          <textarea 
            className="textarea is-neon" 
            placeholder="Paste notes here..."
            value={material} 
            onChange={(e) => setMaterial(e.target.value)}
          />
        </div>
      </div>

      <button 
        className={`button is-neon is-fullwidth ${loading ? 'is-loading' : ''}`} 
        onClick={handleSubmit} 
        disabled={!topic || loading}
      >
        GENERATE
      </button>

      {error && <div className="notification is-danger mt-3">{error}</div>}
    </div>
  );
};

export default FlashcardForm;