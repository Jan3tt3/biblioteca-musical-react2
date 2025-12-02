import React from "react";
import Song from "../Song/Song";
import "./styles.css";

const Library = ({ library, onRemove }) => {
  return (
    <aside className="library">
      <h2>Mi Biblioteca</h2>

      {library.length === 0 ? (
        <p className="empty">Tu biblioteca está vacía.</p>
      ) : (
        <div className="library-list">
          {library.map((s) => (
            <div key={s.id} className="lib-item">
              {/* Reutilizamos Song pero sin botón agregar; mostrar botón quitar */}
              <Song song={s} showAddButton={false} />
              <div className="lib-actions">
                <button className="btn-remove" onClick={() => onRemove(s.id)}>Quitar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};

export default Library;
