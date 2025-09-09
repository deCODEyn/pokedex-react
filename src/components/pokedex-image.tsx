import pokedex from "@/assets/images/pokedex.png";
import { Image } from "@/components/image";

export default function PokedexImage() {
  return (
    <Image
      alt="pokedex"
      className="relative z-0 w-full max-w-[26rem]"
      src={pokedex}
    />
  );
}
