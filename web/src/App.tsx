import { useTopics } from "./hooks/useTopics";

function App() {
  const { state, retry } = useTopics();

  if (state.status === "loading") {
    return <main className="p-4">Loading…</main>;
  }

  if (state.status === "error") {
    return (
      <main className="p-4">
        <p>{state.message}</p>
        <button onClick={retry}>Retry</button>
      </main>
    );
  }

  return <main className="p-4">{state.topics.length} topics</main>;
}

export default App;
