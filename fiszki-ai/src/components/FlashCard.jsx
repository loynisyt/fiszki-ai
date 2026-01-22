import React, { useState } from 'react';
import { Typography } from '@mui/material'; // Keeping Typography for nice font handling

const Flashcard = ({ flashcard }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="column is-4">
      <div className="flashcard-container" onClick={() => setFlipped(!flipped)}>
        <div className={`flashcard-inner ${flipped ? 'is-flipped' : ''}`}>
          
          {/* FRONT FACE */}
          <div className="flashcard-face">
            <Typography variant="h6" className="text-neon-blue" sx={{ fontWeight: 'bold' }}>
              QUESTION
            </Typography>
            <Typography variant="body1" sx={{ mt: 2, textAlign: 'center', color: 'white' }}>
              {flashcard.question}
            </Typography>
            <Typography variant="caption" sx={{ mt: 4, color: '#555' }}>
              (Click to flip)
            </Typography>
          </div>

          {/* BACK FACE */}
          <div className="flashcard-face is-back">
            <Typography variant="h6" className="text-neon-pink" sx={{ fontWeight: 'bold' }}>
              ANSWER
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, textAlign: 'center', color: '#eee' }}>
              {flashcard.answer}
            </Typography>
            
            <hr style={{ width: '50%', borderColor: '#333', margin: '1rem 0' }} />
            {/* Explanation and Source */}
            <Typography variant="body2" sx={{ textAlign: 'center', color: '#aaa', fontSize: '0.9rem' }}>
              {flashcard.explanation}
            </Typography>
            <Typography variant="caption" sx={{ mt: 2, color: '#666', fontStyle: 'italic' }}>
              Src: {flashcard.source}
            </Typography>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Flashcard;