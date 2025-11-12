import React, { useState } from 'react';
import './Index.css';
import citiesData from './cities.json';

function Input() {
  const [inputValue, setInputValue] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value) {
      const foundCity = citiesData.find((city) => city.startsWith(value));
      if (foundCity && foundCity.toLowerCase() !== value.toLowerCase()) {
        setSuggestion(foundCity);
      } else {
        setSuggestion('');
      }
    } else {
      setSuggestion('');
    }
  };

  const handleKeyDown = (e) => {
    if ((e.key === 'Tab' || e.key === 'ArrowRight') && suggestion) {
      if (e.target.selectionStart === inputValue.length) {
        e.preventDefault();
        setInputValue(suggestion);
        setSuggestion('');
      }
    }
  };

  return (
    <div className="autocomplete-container">
      <input
        type="text"
        className="suggestion-input"
        value={suggestion}
        disabled
        aria-hidden="true"
      />
      <input
        type="text"
        className="real-input"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Enter a city..."
      />
    </div>
  );
}

export default Input;