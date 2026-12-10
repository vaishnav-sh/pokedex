import { State } from "../state.js";
import { pick } from "../select.js";
import { Message, show } from "../ui.js";
import { commandInspect } from "./inspect.js";

export async function commandPokedex(state: State) {
  const names = Object.keys(state.pokedex);
  if (names.length === 0) return show(<Message>your pokedex is empty</Message>);

  const pokemon = await pick(state, "Your Pokedex", names);
  if (pokemon) await commandInspect(state, pokemon);
}
