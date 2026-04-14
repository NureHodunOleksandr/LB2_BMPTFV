function SearchBar({
  buttonLabel = "Пошук",
  onClear,
  onSearch,
  onValueChange,
  placeholder,
  value
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder={placeholder}
      />
      <button className="button button-primary" type="submit">
        {buttonLabel}
      </button>
      {value ? (
        <button className="button button-ghost" type="button" onClick={onClear}>
          Очистити
        </button>
      ) : null}
    </form>
  );
}

export default SearchBar;
