import React from "react";
import "./styles/Header.css";
const Header = ({searchTerm,setSearchTerm,sortYear,setSortYear,darkMode,setDarkMode}) => {
    return(
        <header>
            <div className="logo">
                <h1>Cine Scope</h1>
            </div>
            <div className="header-controls">
                <input type="text" placeholder="Search Movies..." value={searchTerm} onChange={(e)=> setSearchTerm(e.target.value)}/>
                <select value={sortYear || ""} onChange={(e)=> setSortYear(e.target.value)}>
                    <option value="">Sort by Year</option>
                    <option value="asc">Year Ascending</option>
                    <option value="dsc">year Descending</option>
                </select>
                <label>
                    <input type="checkbox" checked={darkMode} onClick={()=>setDarkMode(!darkMode)}/>
                    Dark Mode
                </label>
            </div>
        </header>
    );
};
export default Header;