
import React from "react";
function SearchBar({searchTerm, onSearchChange}) {
  return (
    <div className='search-box'>
        <span className="search-icon" aria-hidden="true">
        ⌕
      </span>
      <input type="text" 
      placeholder='search memebers by name or course..'
      value={searchTerm}
      onChange={(e)=>onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar