import { useState, useEffect } from 'react';
import { getFilmes, deleteFilme } from '../api/filmeService';
import FilmeCard from '../components/FilmeCard';

function FilmesPage() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarFilmes = async () => {
    try {
      const response = await getFilmes();
      setFilmes(response.data);
    } catch (error) {
      console.error("Erro ao buscar filmes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarFilmes();
  }, []);

  const handleExcluir = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir este filme?")) {
      try {
        await deleteFilme(id);
        carregarFilmes();
      } catch (error) {
        alert("Erro ao excluir o filme.");
      }
    }
  };

  if (loading) return <p>Carregando catálogo...</p>;

  return (
    <div>
      <h2>Catálogo de Filmes</h2>
      {filmes.length === 0 ? (
        <p>Nenhum filme cadastrado.</p>
      ) : (
        <div className="filmes-grid">
          {filmes.map(filme => (
            <FilmeCard key={filme.id} filme={filme} onDelete={handleExcluir} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FilmesPage;