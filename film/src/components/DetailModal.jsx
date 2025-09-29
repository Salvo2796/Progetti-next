export default function DetailModal({ show, onClose }) {
  if (!show) return null;

  return (
    <div style={{
      background: "#785454ff",
      padding: "20px",
      marginTop: "20px",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
    }}>
      <h2 style={{ marginTop: 0 }}>{show.title}</h2>
      <p><strong>Anno:</strong> {show.year}</p>
      <p><strong>Genere:</strong> {show.genres.join(", ")}</p>
      <div dangerouslySetInnerHTML={{ __html: show.summaryHTML }} style={{ marginTop: "10px" }} />
      <button
        onClick={onClose}
        style={{
          marginTop: "15px",
          padding: "5px 15px",
          cursor: "pointer",
          borderRadius: "4px",
          backgroundColor: "#333",
          color: "#fff",
          border: "none"
        }}
      >
        Chiudi
      </button>
    </div>
  );
}
