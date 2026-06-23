import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FilmesPage from './pages/FilmesPage';
import FilmeFormPage from './pages/FilmeFormPage';
import Header from './components/Header';
import './App.css';

function App() {
  const [temaEscuro, setTemaEscuro] = useState(() => {
    return localStorage.getItem('tema') === 'claro' ? false : true;
  });

  useEffect(() => {
    if (temaEscuro) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('tema', 'escuro');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('tema', 'claro');
    }
  }, [temaEscuro]);

  const toggleTema = () => setTemaEscuro(!temaEscuro);

  return (
    <BrowserRouter>
      <Header toggleTema={toggleTema} temaEscuro={temaEscuro} />
      <div className="container">
        <Routes>
          <Route path="/" element={<FilmesPage />} />
          <Route path="/filmes/novo" element={<FilmeFormPage />} />
          <Route path="/filmes/editar/:id" element={<FilmeFormPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;