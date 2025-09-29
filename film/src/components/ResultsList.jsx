import ResultCard from "./ResultCard";

export default function ResultsList({ items, onSelect, favorites, toggleFavorite }) {
    return (
        <ul>
            {items.map((f) => (
                <ResultCard 
                key={f.id}
                film={f} 
                onSelect={onSelect} 
                favorites={favorites}
                toggleFavorite={toggleFavorite} />
            ))}
        </ul>
    );
}
