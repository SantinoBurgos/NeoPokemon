
const BASE_URL = 'https://pokeapi.co/api/v2';

// trae la lista de Pokemon con todos sus detalles
export async function fetchPokemons(limit = 151) {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    if (!response.ok) throw new Error('Error al obtener el listado de Pokémon');
    
    const data = await response.json();
    
    // mapeamos para hacer un fetch por cada pokemon y traer la info completa
    const detailPromises = data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      return res.json();
    });
    
    return await Promise.all(detailPromises);
  } catch (error) {
    console.error(error);
    throw error;
  }
}


// busca un solo Pokemon especifico por nombre o ID
export async function fetchPokemonByNameOrId(search) {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${search.toLowerCase().trim()}`);
    if (!response.ok) throw new Error('No se encontró ningún Pokémon con ese nombre o ID');
    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}