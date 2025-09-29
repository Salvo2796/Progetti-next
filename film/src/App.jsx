import { useState, useEffect } from "react";
import { searchTitles, getTitleById } from "./api/tvmazeAdapter";
import { useDebounce } from "./hooks/useDebounce";
import ResultsList from "./components/ResultsList";
import DetailModal from "./components/DetailModal";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";

export default function App() {
  const [query, setQuery] = useState("");
  const [allResults, setAllResults] = useState([]);
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const debouncedQuery = useDebounce(query, 500);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });

  const pageSize = 3;

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  useEffect(() => {
    if (!debouncedQuery) {
      setAllResults([]);
      setResults([]);
      setPage(1);
      setTotalPages(1);
      return;
    }

    searchTitles(debouncedQuery).then((res) => {
      setAllResults(res.items);
      setPage(1);
      const pages = Math.max(1, Math.ceil(res.items.length / pageSize));
      setTotalPages(pages);
      setResults(res.items.slice(0, pageSize));
    });
  }, [debouncedQuery]);

  useEffect(() => {
    const start = (page - 1) * pageSize;
    setResults(allResults.slice(start, start + pageSize));
  }, [page, allResults]);

  async function handleSelect(id) {
    const detail = await getTitleById(id);
    setSelected(detail);
  }

  return (
    <main style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",     
    justifyContent: "center", 
    minHeight: "100vh",      
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    backgroundColor: "#ebc7c7ff",
    width:"100vw"
  }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>TVMaze Search</h1>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Cerca serie..."
      />

      <ResultsList
        items={results}
        onSelect={handleSelect}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />

      <DetailModal show={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
