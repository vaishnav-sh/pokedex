import type { State } from "../state.js";
import { pick } from "../select.js";
import { commandExplore } from "./explore.js";

export async function commandmap(state: State) {
  const { pokeInstance } = state;
  const data = await pokeInstance.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;
  const location = await pick(state, "Locations", data.results.map(({ name }) => name));
  if (location) await commandExplore(state, location);
}
