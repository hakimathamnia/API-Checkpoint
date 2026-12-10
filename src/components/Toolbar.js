import Icon from "./Icon";
import { SORT_OPTIONS } from "../utils/userUtils";

export default function Toolbar({ query, onQueryChange, sortKey, onSortChange, disabled }) {
  return (
    <div className="toolbar" role="search">
      <div className="search">
        <Icon name="search" size={18} className="search__icon" />
        <label htmlFor="user-search" className="visually-hidden">
          Search users
        </label>
        <input
          id="user-search"
          type="search"
          className="search__input"
          placeholder="Search by name, email, company or city"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          disabled={disabled}
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search__clear"
            onClick={() => onQueryChange("")}
            aria-label="Clear the search field"
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      <label className="sort">
        <span className="sort__label">Sort by</span>
        <select
          className="sort__select"
          value={sortKey}
          onChange={(event) => onSortChange(event.target.value)}
          disabled={disabled}
        >
          {Object.entries(SORT_OPTIONS).map(([key, option]) => (
            <option key={key} value={key}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
