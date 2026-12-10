import { State } from "../state.js";
import { pick } from "../select.js";
import { commandCatch } from "./catch.js";

export async function commandExplore(
  state: State,
  ...args: string[]
): Promise<void> {
  const { pokeInstance } = state;
  const [locationName] = args;

  const data = await pokeInstance.fetchLocation(locationName);
  const names = data.pokemon_encounters.map(({ pokemon }) => pokemon.name);
  const pokemon = await pick(state, `Pokemon in ${locationName}`, names);
  if (pokemon) await commandCatch(state, pokemon);
}
