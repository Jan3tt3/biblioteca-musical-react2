import React from "react";
import Song from "../Song/Song";
import "./styles.css";

const SearchResults = ({ results, onAddToLibrary }) => {
  return (
    <section className="search-results">
      <h2>Resultados de búsqueda</h2>
      {results.length === 0 ? (
        <p className="empty">No hay resultados.</p>
      ) : (
        <div className="results-grid">
          {results.map((s) => (
            <Song key={s.id} song={s} onAdd={onAddToLibrary} />
          ))}
        </div>
      )}
    </section>
  );
};

export default SearchResults;
