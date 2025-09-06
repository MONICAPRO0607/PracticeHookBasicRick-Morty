import React, { useState } from "react";
import "./character.css";

const Character = ({ character }) => {
  const [rotated, setRotated] = useState(false);

  const handleClick = () => {
    setRotated(!rotated);
  };

  return (
    <div className="character-card">
      <div className="character-image-container">
        <img
          src={character.image}
          alt={character.name}
          className={`character-image ${rotated ? "rotated" : ""}`}
          onClick={handleClick}
        />
      </div>
      <h3 className="character-name">{character.name}</h3>
    </div>
  );
};

export default Character;