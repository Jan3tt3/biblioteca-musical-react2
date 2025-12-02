import React, { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import "./App.css";

/* Datos ficticios de búsqueda */
const MOCK_RESULTS = [
  { id: "s1", title: "Blinding Lights", artist: "The Weeknd", duration: "3:20" },
  { id: "s2", title: "Bohemian Rhapsody", artist: "Queen", duration: "5:55" },
  { id: "s3", title: "Someone Like You", artist: "Adele", duration: "4:45" },
  { id: "s4", title: "Shape of You", artist: "Ed Sheeran", duration: "3:53" },
  { id: "s5", title: "Smells Like Teen Spirit", artist: "Nirvana", duration: "5:01" }
];

function App() {
  // resultados de búsqueda (ficticios)
  const [results] = useState(MOCK_RESULTS);
  // biblioteca personalizada (inicialmente vacía)
  const [library, setLibrary] = useState([]);

  // useEffect para imprimir mensaje cada vez que la biblioteca cambie
  useEffect(() => {
    console.log("📚 Biblioteca actualizada. Cantidad:", library.length);
  }, [library]);

  // Agregar canción (si no existe)
  const handleAddToLibrary = (song) => {
    setLibrary((prev) => {
      if (prev.some((s) => s.id === song.id)) {
        // ya existe: opcionalmente notificar al usuario (console)
        console.log(`ℹ️ La canción "${song.title}" ya está en la biblioteca.`);
        return prev;
      }
      return [...prev, song];
    });
  };

  // Remover canción
  const handleRemoveFromLibrary = (id) => {
    setLibrary((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app-root">
      <div className="container">
        <Header />

        <main className="main-grid">
          <section className="left-col">
            <SearchResults results={results} onAddToLibrary={handleAddToLibrary} />
          </section>

          <section className="right-col">
            <Library library={library} onRemove={handleRemoveFromLibrary} />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
