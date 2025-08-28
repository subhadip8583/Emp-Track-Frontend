export default function Counter({ count, setCount }) {
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  return (
    <div className="flex items-center w-[80px] h-[30px]">
      <button
        className="w-[30%] h-full border-none rounded-tl-sm rounded-bl-sm bg-cyan-500"
        onClick={decrement}
      >
        -
      </button>
      <div className="w-[40%] h-full border-none bg-zinc-700 flex items-center justify-center text-white">{count}</div>
      <button
        className="w-[30%] h-full border-none rounded-tr-sm rounded-br-sm bg-cyan-500"
        onClick={increment}
      >
        +
      </button>
    </div>
  );
}
