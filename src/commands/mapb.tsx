import type { State } from "../state.js";
import { pick } from "../select.js";
import { Message, show } from "../ui.js";
import { commandExplore } from "./explore.js";

export async function commandmapb(state: State) {
  const { pokeInstance } = state;
  if (!state.prevLocationsURL) {
    show(<Message>you're on the first page</Message>);
    state.nextLocationsURL = null;
    return;
  }

  const data = await pokeInstance.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;
  const location = await pick(state, "Locations", data.results.map(({ name }) => name));
  if (location) await commandExplore(state, location);
}
