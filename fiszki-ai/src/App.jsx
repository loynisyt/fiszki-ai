import React, { useState } from 'react';
import 'bulma/css/bulma.min.css';
import './App.css';
import { generateFlashcards } from './services/aiService';
import Flashcard from './components/Flashcard';
import FlashcardForm from './components/FlashcardForm';

function App() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // The function we pass down to the Form component
  const handleGenerate = async (topic, material, count) => {
    setLoading(true);
    setError('');
    setCards([]);
    
    try {
      const data = await generateFlashcards(topic, material, count);
      setCards(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar is-black" style={{ borderBottom: '1px solid #00d1ff' }}>
        <div className="navbar-brand">
          <div className="navbar-item">
            <h1 className="title is-4 text-neon-blue" style={{ letterSpacing: '2px' }}>
              ⚡ FISZKI AI
            </h1>
          </div>
        </div>
      </nav>

      <div className="section">
        <div className="columns">
          
          {/* Sidebar - Now using the component */}
          <div className="column is-12">
            <FlashcardForm 
              onGenerate={handleGenerate} 
              loading={loading} 
              error={error} 
            />
          </div>

        


        </div>
          <div className="column is-12">
            {cards.length === 0 && !loading && (
              <div className="has-text-centered mt-6">
                 <h2 className="subtitle has-text-grey">
                   Enter a topic to generate your AI deck.
                 </h2>
              </div>
            )}
            
            <div className="columns is-multiline">
              {cards.map((card, index) => (
                <Flashcard key={index} flashcard={card} />
              ))}
            </div>
          </div>
      </div>
    </div>
  );
}

export default App;