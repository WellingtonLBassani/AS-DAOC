import { Link } from 'react-router-dom';

function Header({ toggleTema, temaEscuro }) {
  return (
    <header style={{ padding: '1rem 20px', background: '#111', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0, color: '#f5c518' }}>⭐ CineList</h2>
      <nav style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button onClick={toggleTema} style={{ background: 'transparent', border: '1px solid #fff', color: '#fff', padding: '5px 10px' }}>
          {temaEscuro ? '☀️ Tema Claro' : '🌙 Tema Escuro'}
        </button>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Catálogo</Link>
        <Link to="/filmes/novo" style={{ color: '#000', background: '#f5c518', padding: '6px 12px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>
          + Novo Filme
        </Link>
      </nav>
    </header>
  );
}

export default Header;