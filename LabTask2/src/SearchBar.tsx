import './App.css'
import PropTypes from 'prop-types'

interface searchBarProp {
    query: string,
    onQueryChange: (value: string) => void,
    placeholder?: string,
}

// Reusable search input. The query state lives in the parent (App),
// this component only shows it and reports changes back up.
export default function SearchBar({ query, onQueryChange, placeholder = "Search..." }: searchBarProp) {
    return (
        <div className="mySearchBar">
            <span className="icon">🔍</span>
            <input
                type="text"
                value={query}
                placeholder={placeholder}
                onChange={(e) => {
                    onQueryChange(e.target.value)
                }}
            ></input>
            {
                (query !== "") ? (
                    <button className="clear" onClick={() => onQueryChange("")}>✕</button>
                ) : null
            }
        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
}
