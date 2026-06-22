import { useState } from "react";

function SearchBar({ onSearch }) {

    const [search, setSearch] = useState("");

    return (

        <div className="max-w-7xl mx-auto px-6 py-6">

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {

                    setSearch(e.target.value);
                    onSearch(e.target.value);

                }}
                className="w-full border rounded-lg p-3"
            />

        </div>

    );

}

export default SearchBar;