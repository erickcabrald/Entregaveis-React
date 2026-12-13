export async function buscarPokemon(nome) {
  const resposta = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`,
  );

  if (resposta.status === 404) {
    throw new Error("not_found");
  }

  if (!resposta.ok) {
    throw new Error("request_error");
  }

  const dados = await resposta.json();

  return dados;
}
