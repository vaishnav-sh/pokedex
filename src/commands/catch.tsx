import { setTimeout as sleep } from "node:timers/promises";
import { Text, render, useAnimation } from "ink";
import { State } from "../state.js";
import { Message, show } from "../ui.js";

function Throwing({ name }: { name: string }) {
  const { frame } = useAnimation({ interval: 300 });
  return (
    <Text color="gray">
      Throwing a Pokeball at {name}... <Text color="red">{frame % 2 ? " " : "◓"}</Text>
    </Text>
  );
}

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const { pokeInstance } = state;
  const [pokemonName] = args;

  if (state.pokedex.hasOwnProperty(pokemonName))
    return show(<Message>You already caught {pokemonName}!</Message>);

  const app = render(<Throwing name={pokemonName} />, { exitOnCtrlC: false, patchConsole: false });
  const [result] = await Promise.allSettled([pokeInstance.fetchPokemon(pokemonName), sleep(2000)]);
  app.clear();
  app.unmount();
  show(<Message color="gray">Threw a Pokeball at {pokemonName}</Message>);
  if (result.status === "rejected") throw result.reason;
  const data = result.value;

  const chance = 100 / (100 + (data.base_experience ?? 100));
  if (Math.random() < chance) {
    show(<Message color="green">{data.name} was caught!</Message>);
    state.pokedex[data.name] = data;
  } else {
    show(<Message color="red">{data.name} escaped!</Message>);
  }
}
