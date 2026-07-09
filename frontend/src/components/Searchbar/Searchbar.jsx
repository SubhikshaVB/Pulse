import "./SearchBar.css";
import { useState } from "react";

function SearchBar({ onSearch }) {

    const [username, setUsername] = useState("");

    const handleSearch = () => {

        if (username.trim() === "") return;

        onSearch(username);

    };

    return (

        <div className="search">

            <input
                type="text"
                placeholder="Enter any GitHub username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSearch();
                    }
                }}
            />

            <button onClick={handleSearch}>
                Generate Report
            </button>

        </div>

    );

}

export default SearchBar;