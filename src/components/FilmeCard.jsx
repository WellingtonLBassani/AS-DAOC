import { useNavigate } from 'react-router-dom';

function FilmeCard({ filme, onDelete }) {
  const navigate = useNavigate();

  const imgFallback = "https://via.placeholder.com/300x450/333333/FFFFFF?text=Sem+Imagem";

  return (
    <div className="filme-card">
      <img src={filme.imagem || imgFallback} alt={filme.titulo} className="filme-imagem" />
      
      <div className="filme-info">
        <div className="filme-header">
          <h3>{filme.titulo}</h3>
          <span className="filme-nota">⭐ {filme.nota || "N/A"}</span>
        </div>
        
        <p className="filme-meta">{filme.ano} • {filme.diretor}</p>
        <p className="filme-desc">{filme.descricao || "Nenhuma descrição disponível."}</p>
        
        <div className="filme-actions">
          <button onClick={() => navigate(`/filmes/editar/${filme.id}`)} style={{ flex: 1, background: '#444', color: '#fff', border: 'none', padding: '8px' }}>
            Editar
          </button>
          <button onClick={() => onDelete(filme.id)} style={{ flex: 1, background: '#dc3545', color: '#fff', border: 'none', padding: '8px' }}>
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilmeCard;