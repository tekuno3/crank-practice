import type { Context } from "@b9g/crank";

export function* Counter(this: Context) {
  let count = 0;

  const increment = () => {
    count++;
    this.refresh();
  }

  for ({} of this) {
    yield (
      <>
        <div>{count}</div>
        <button onClick={increment} >
          Increment
        </button>
      </>
    );
  }
}
