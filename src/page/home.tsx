import ButtonControl from "@/components/buttons-control";
import InputSearch from "@/components/input-search";
import PokedexImage from "@/components/pokedex-image";
import PokemonInfo from "@/components/pokemon-info";
import PokemonSprite from "@/components/pokemon-sprite";
import { usePokemonApi } from "@/hooks/use-pokemon-api";

export function Home() {
  const { pokemon, loading, error, fetchPokemon, next, prev } =
    usePokemonApi(1);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-red-500 to-white p-1">
      <div className="relative w-full max-w-[26rem]">
        <PokemonSprite error={error} id={pokemon?.id} loading={loading} />
        <PokemonInfo
          error={error}
          id={pokemon?.id}
          loading={loading}
          name={pokemon?.name}
        />
        <InputSearch onSearch={fetchPokemon} />
        <ButtonControl onNext={next} onPrev={prev} />
        <PokedexImage />
      </div>
    </main>
  );
}
