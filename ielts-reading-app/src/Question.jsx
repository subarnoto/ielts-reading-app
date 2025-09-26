function Question({ question }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <p><strong>{question.questionText}</strong></p>
      {question.options ? (
        question.options.map((opt, i) => (
          <label key={i} style={{ display: "block" }}>
            <input type="radio" name={question.qId} /> {opt}
          </label>
        ))
      ) : (
        <input type="text" placeholder="Write your answer" />
      )}
    </div>
  );
}

export default Question;
