function Passage({ title, text }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", maxHeight: "200px", overflowY: "scroll", marginBottom: "20px" }}>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default Passage;
