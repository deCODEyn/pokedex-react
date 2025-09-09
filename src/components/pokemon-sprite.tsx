import { Image } from "@/components/image";

type Props = {
  id?: number;
  loading: boolean;
  error: boolean;
};

const IMAGE_CARACTERES = 4;

export default function PokemonSprite({ id, loading, error }: Props) {
  let spriteUrl = "";

  if (loading) {
    spriteUrl =
      "https://projectpokemon.org/images/sprites-models/sv-sprites-home/0000.png";
  } else if (error) {
    spriteUrl =
      "https://archives.bulbagarden.net/media/upload/a/a1/Substitute_artwork.png";
  } else if (id) {
    const padded = id.toString().padStart(IMAGE_CARACTERES, "0");
    spriteUrl = `https://projectpokemon.org/images/sprites-models/sv-sprites-home/${padded}.png`;
  }

  return (
    <Image
      alt="Pokemon image"
      className="-translate-x-[60%] absolute bottom-[55%] left-1/2 z-10 h-[25%] translate-y-[30%]"
      src={spriteUrl}
    />
  );
}
