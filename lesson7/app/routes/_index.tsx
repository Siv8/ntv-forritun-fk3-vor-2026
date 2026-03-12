import { ThemeToggle } from "../components/ThemeToggle";
import { useCounter } from "../context";

export default function Index() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <main className="main">
      <h1>Lesson 7</h1>

      <ThemeToggle />

      <div className="card">
        <h2>Counter</h2>
        <p>Count: {count}</p>

        <div className="counter-actions">
          <button type="button" onClick={increment}>
            Increment
          </button>
          <button type="button" onClick={decrement}>
            Decrement
          </button>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </main>
  );
}

