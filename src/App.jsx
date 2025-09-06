import React, { useEffect, useState } from "react";
import Character from "./components/character/character";
import "./App.css";

const App = () => {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch("https://rickandmortyapi.com/api/character");
        const data = await response.json();
        setCharacters(data.results); // Guardamos los personajes en el estado
      } catch (error) {
        console.error("Error al obtener los personajes:", error);
      }
    };

    fetchCharacters();
  }, []);

  return (
    <div className="app">
      <h1 className="title">Rick and Morty Characters</h1>
      <div className="grid">
        {characters.map((char) => (
          <Character key={char.id} character={char} />
        ))}
      </div>
    </div>
  );
};

export default App;