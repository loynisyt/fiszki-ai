import React, { useState,useEffect } from 'react';
import 'bulma/css/bulma.min.css';
import './App.css';
import { generateFlashcards } from './services/aiService';
import Flashcard from './components/Flashcard';
import FlashcardForm from './components/FlashcardForm';

function App() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [material, setMaterial] = useState('');


  useEffect(() => {
    const savedMaterial = loadDataFromLocalStorage();
    setMaterial(savedMaterial);
  }, []);

  // The function we pass down to the Form component
const loadDataFromLocalStorage = () => {
  const savedMaterial = localStorage.getItem('materialData');
  return savedMaterial || '';
}


  const handleGenerate = async (topic, material, count) => {
    setLoading(true);
    setError('');
    setCards([]);

   // data to localstorage
    localStorage.setItem('materialData', material);
    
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
            <h1 className="title is-4 text-neon-blue" >
               FISZKI AI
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
              initialMaterial={material}
            />
          </div>

        


        </div>
          <div className="column is-12">
            {cards.length === 0 && !loading && (
              <div className="has-text-centered mt-6">
               

                <p className="subtitle is-5 has-text-grey-light">
                  Wpisz temat i wygeneruj fiszki aby zaczac!
                </p>
              </div>
            )}

            {loading && (
              <div className="has-text-centered mt-6">
                <button className="button is-loading is-black is-large neon-button"></button>
                <p className="subtitle is-5 has-text-grey-light mt-3">
                  Generowanie fiszek, prosze czekac...
                </p>
              </div>
            )}

            {!loading && cards.length > 0 && (
              <div className="columns is-multiline">
                {cards.map((card) => (
                  <Flashcard key={card.id} flashcard={card} />
                ))}
              </div>
            )}
            
           
          </div>
      </div>
    </div>
  );
}

export default App;