// src/components/Spinner.jsx
import React from 'react';

const Spinner = () => {
  return (
    <div className="spinner-container">
      <div className="loader"></div>
      <p>Loading data...</p>
    </div>
  );
};

export default Spinner; // <-- THIS IS THE CRUCIAL DEFAULT EXPORT