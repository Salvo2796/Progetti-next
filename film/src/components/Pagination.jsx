export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <button
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page === 1}
        style={{ marginRight: "10px", padding: "5px 10px", cursor: "pointer" }}
      >
        ⬅ Precedente
      </button>

      <span style={{ margin: "0 10px" }}>
        Pagina {page} di {totalPages}
      </span>

      <button
        onClick={() => setPage(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        style={{ marginLeft: "10px", padding: "5px 10px", cursor: "pointer" }}
      >
        Successiva ➡
      </button>
    </div>
  );
}
