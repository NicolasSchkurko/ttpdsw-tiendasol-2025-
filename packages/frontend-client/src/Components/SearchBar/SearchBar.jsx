import "./SearchBar.css";

export default function SearchBar({ placeHolder, value, onChange, onSubmit }) {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder={placeHolder}
        className="search-input"
        value={value}
        onChange={onChange}
      />
    </form>
  );
}
