type Props = {
  id?: number;
  name?: string;
  loading: boolean;
  error: boolean;
};

export default function PokemonInfo({ id, name, loading, error }: Props) {
  if (loading) {
    return null;
  }

  if (error) {
    return (
      <h1 className="absolute top-[55%] right-[25%] z-10 font-extrabold text-[clamp(0.5rem,5vw,1.2rem)] text-gray-400">
        <span className="mr-1">00</span>
        <span className="text-[#3A444D] capitalize">not found :(</span>
      </h1>
    );
  }

  if (!(id && name)) {
    return null;
  }

  return (
    <h1 className="absolute top-[55%] right-[22%] z-10 font-extrabold text-[clamp(0.5rem,5vw,1.2rem)] text-gray-400">
      <span className="mr-1">#{id}</span>
      <span className="text-[#3A444D] capitalize"> {name}</span>
    </h1>
  );
}
