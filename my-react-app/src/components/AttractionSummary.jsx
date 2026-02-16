import React from 'react';
import './AttractionSummary.css';

function AttractionSummary({ attraction, onClose }) {
  if (!attraction) return null;

  return (
    <div className="attraction-summary-overlay">
      <div className="attraction-summary-modal">
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{attraction.name}</h2>
        <p>{attraction.description}</p>
        <p><strong>가까운 역:</strong> {attraction.station}</p>
        <p><strong>카테고리:</strong> {attraction.category}</p>
        {attraction.rating && <p><strong>평점:</strong> {attraction.rating}</p>}
      </div>
    </div>
  );
}

export default AttractionSummary;
