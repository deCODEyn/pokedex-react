type Props = {
  onSearch: (value: string) => void;
};

export default function InputSearch({ onSearch }: Props) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const value = String(formData.get("search") || "").toLowerCase();
    if (value) {
      onSearch(value);
    }
    e.currentTarget.reset();
  };

  return (
    <form
      className="absolute top-[68%] left-[14%] z-10 w-[65%] rounded-lg bg-white"
      onSubmit={handleSubmit}
    >
      <input
        className="h-[5vh] w-full rounded-lg border-[#333333] border-[2px] px-4 py-4 font-semibold text-[#3A444D] text-[clamp(0.5rem,5vw,1rem)] shadow-[-2px_2px_0_#888,-4px_4px_0_#333] outline-none"
        name="search"
        placeholder="Name or number"
        required
        type="search"
      />
    </form>
  );
}
