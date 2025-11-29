import "./SearchFilter.css";

const SearchFilter = ({ setSearchText }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by title..."
        className="search-input"
        onChange={(e) => setSearchText(e.target.value)}
      />
    </div>
  );
};

export default SearchFilter;
