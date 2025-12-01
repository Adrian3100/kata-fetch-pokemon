import React from "react";
import PokemonDisplay from "./PokemonDisplay";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Pokemon Kata - Pikachu</h1>
      <PokemonDisplay />
    </div>
  );
}