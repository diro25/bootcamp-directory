function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="student-search">Search students</label>
      <input
        id="student-search"
        type="search"
        placeholder="Search by name or course"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;