import React, { useState, useEffect } from "react";
import Passage from "./Passage";
import Question from "./Question";

function App() {
  const [passages, setPassages] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    Promise.all([
      fetch("/passage1.json").then((r) => r.json()),
      fetch("/passage2.json").then((r) => r.json()),
      fetch("/passage3.json").then((r) => r.json()),
    ]).then(setPassages);
  }, []);

  if (passages.length === 0) return <p>Loading...</p>;

  const passage = passages[current];

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <Passage title={passage.title} text={passage.text} />
      {passage.questions.map((q, i) => (
        <Question key={i} question={q} />
      ))}

      <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
        <button disabled={current === 0} onClick={() => setCurrent(current - 1)}>Previous</button>
        <button disabled={current === passages.length - 1} onClick={() => setCurrent(current + 1)}>Next</button>
      </div>
    </div>
  );
}

export default App;
