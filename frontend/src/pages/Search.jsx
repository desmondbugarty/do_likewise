import React, { useState,useEffect,useRef} from "react";
// import "../css/Search.css";

const TrendingSearches = [
  "earpods",
  "watches for men",
  "sneakers",
  "smart phones",
];

function Search(){
  const [searchOpen, setSearchOpen,] = useState(false);
  const [searchValue, setSearchValue]= useState("");
  const searchRef = useRef(null);

  const openSearch = () => {
    setSearchOpen(true);
  }

  const CloseSearch = () => {
    setSearchOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !
        searchRef.current.contains(event.target)
      ) {
        CloseSearch();
      }
    };

    if (searchOpen) {
      document.addEventListener("mounsedown",
        handleClickOutside);
    }

    return () => {

      document.removeEventListener("mousedown",
      handleClickOutside);
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        CloseSearch();
      }
    };
    document.addEventListener("keydown",
      handleEscape);

      return () => {
        document.removeEventListener("keydown",
        handleEscape);
      };
  }, []);

  const selectTrending = (search) => {
    setSearchValue(search);
  };

  const handleSaerch = (event) => {
    event.preventDefault();

    if (!searchValue.trim()) return;

    console.log("Search for:",
    searchValue);
  };

  return (
    <div className="app">
      <hearder className="hearder">
        <div className="logo">
          JUMIA
        </div>

        <div ref={searchRef}
        className={`search-wrapper ${
          searchOpen ? "search-active" :""
        }`}>
          <form className="search-bar"
          onSubmit={handleSaerch}
          >
            <spam className="search-icon"><img src="/public/image/search11.png" alt /></spam>

            <input
             type="text"
             placeholder="Search products, brands and categories"
             value={searchValue}
             onFocus={openSearch}
             onChange={(event) => 
              setSearchValue(event.target.value)
             }/>

             <button type="submit">
              Search
             </button>
          </form>
          {Search && (
            <div className="search-dropdown">
              <h3>TRENDING SEARCH</h3>
              <div className="trending-list">
                {TrendingSearches.map((item) =>(
                  <button
                  key={item}
                  className="trending-item"
                  onClick={() =>
                    selectTrending(item)}>

                      {item}
                  </button>
                ))}
              </div>

            </div>
          )}
        </div>
        <div className="account">
          <span className="arrow"><img src="/public/image/downarrow.png" alt=""/></span>
        </div>
      </hearder>
      {searchOpen && (
        <div className="backdrop"
        onClick={CloseSearch}>
        </div>
      )}
      
    </div>
  )
}

export default Search;