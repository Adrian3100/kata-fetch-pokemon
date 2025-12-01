import React, { useState, useEffect } from "react";

// :white_check_mark: Callback OUTSIDE the component
export function transformPokemonData(apiData) {
  return {
    name: apiData.name,
    height: apiData.height,
    weight: apiData.weight,
    imgUrl: apiData.sprites?.front_default,
  };
}

export default function PokemonDisplay() {
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const url = "https://pokeapi.co/api/v2/pokemon/pikachu";
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      // :white_check_mark: use the outside callback here
      .then(transformPokemonData)
      .then((simplifiedPokemon) => {
        setPokemon(simplifiedPokemon);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load Pokémon data.");
        setLoading(false);
      });
  }, []); // empty dependency array → run once on mount
  if (loading) {
    return <p>Loading Pokémon...</p>;
  }
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }
  // By this point, pokemon should be the simplified object
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", maxWidth: "300px" }}>
      <h2>{pokemon.name.toUpperCase()}</h2>
      {pokemon.imgUrl && (
        <img
          src={pokemon.imgUrl}
          alt={pokemon.name}
          style={{ width: "150px", height: "150px" }}
        />
      )}
      <p>Height: {pokemon.height}</p>
      <p>Weight: {pokemon.weight}</p>
    </div>
  );
}











