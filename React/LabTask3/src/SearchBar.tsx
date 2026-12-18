import './App.css'
import { useContext } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'

interface searchBarProp {
    placeholder?: string,
}

// Reusable search input. Reads/writes the query from StudentContext (no prop drilling).
export default function SearchBar({ placeholder = "Search..." }: searchBarProp) {
    let { query, setQuery } = useContext(StudentContext)

    return (
        <div className="mySearchBar">
            <span className="icon">🔍</span>
            <input
                type="text"
                value={query}
                placeholder={placeholder}
                onChange={(e) => {
                    setQuery(e.target.value)
                }}
            ></input>
            {
                (query !== "") ? (
                    <button className="clear" onClick={() => setQuery("")}>✕</button>
                ) : null
            }
        </div>
    )
}

SearchBar.propTypes = {
    placeholder: PropTypes.string,
}
