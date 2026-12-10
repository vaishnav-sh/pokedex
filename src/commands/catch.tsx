import { State } from "../state.js";
import { Message, show } from "../ui.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const { pokeInstance } = state;
  const [pokemonName] = args;

  if (state.pokedex.hasOwnProperty(pokemonName))
    return show(<Message>You already caught {pokemonName}!</Message>);

  show(<Message color="gray">Throwing a Pokeball at {pokemonName}...</Message>);
  const data = await pokeInstance.fetchPokemon(pokemonName);

  const chance = 100 / (100 + (data.base_experience ?? 100));
  if (Math.random() < chance) {
    show(<Message color="green">{data.name} was caught!</Message>);
    state.pokedex[data.name] = data;
  } else {
    show(<Message color="red">{data.name} escaped!</Message>);
  }
}
