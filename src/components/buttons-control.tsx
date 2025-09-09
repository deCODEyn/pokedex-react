type Props = {
  onPrev: () => void;
  onNext: () => void;
};

export default function ButtonControl({ onPrev, onNext }: Props) {
  return (
    <div className="-translate-x-[57%] absolute bottom-[10%] left-1/2 z-10 flex w-[65%] gap-[1.4rem]">
      <button
        className="h-[5vh] w-1/2 rounded-lg border-2 border-black bg-gray-600 py-1 font-semibold text-white shadow-[-2px_2px_0_#444,-4px_4px_0_#000] active:text-[0.9rem] active:shadow-inner"
        onClick={onPrev}
        type="button"
      >
        &lt; Prev
      </button>
      <button
        className="h-[5vh] w-1/2 rounded-lg border-2 border-black bg-gray-600 py-1 font-semibold text-white shadow-[-2px_2px_0_#444,-4px_4px_0_#000] active:text-[0.9rem] active:shadow-inner"
        onClick={onNext}
        type="button"
      >
        Next &gt;
      </button>
    </div>
  );
}
