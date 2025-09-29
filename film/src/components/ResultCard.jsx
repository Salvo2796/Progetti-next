export default function ResultCard({ film, onSelect, favorites, toggleFavorite }) {
  const isFavorite = favorites.includes(film.id);

  return (
    <li style={{
      display: "flex",
      alignItems: "center",
      gap: "15px",
      marginBottom: "15px",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      backgroundColor: "#a07474ff"
    }}>
      {film.poster ? (
        <img src={film.poster} alt={film.title} style={{ width: "80px", borderRadius: "4px" }} />
      ) : (
        <div style={{
          width: "80px",
          height: "120px",
          backgroundColor: "#ddd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "4px",
          fontSize: "12px",
          color: "#666"
        }}>No image</div>
      )}
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 5px 0" }}>{film.title} ({film.year})</h3>
        <div>
          <button
            onClick={() => onSelect(film.id)}
            style={{ marginRight: "10px", padding: "5px 10px", cursor: "pointer" }}
          >
            Dettagli
          </button>
          <button
            onClick={() => toggleFavorite(film.id)}
            style={{
              padding: "5px 10px",
              cursor: "pointer",
              color: isFavorite ? "red" : "#333",
            }}
          >
            {isFavorite ? "❤️ Preferito" : "🤍 Aggiungi ai preferiti"}
          </button>
        </div>
      </div>
    </li>
  );
}
