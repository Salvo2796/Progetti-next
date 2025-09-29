export default function SearchBar({ value, onChange, placeholder }) {
    return (
        <div>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                aria-label="Cerca" />
        </div>
    )

}