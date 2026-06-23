import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createFilme, getFilme, updateFilme } from '../api/filmeService';

function FilmeFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ 
    titulo: '', 
    diretor: '', 
    ano: '',
    nota: '',
    descricao: '',
    imagem: ''
  });

  useEffect(() => {
    if (id) {
      getFilme(id)
        .then(response => setForm(response.data))
        .catch(() => alert("Erro ao carregar dados do filme."));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSalvar = async (e) => {
    e.preventDefault();
    if (!form.titulo || !form.diretor) {
      alert("Pelo menos o título e o diretor são obrigatórios!");
      return;
    }

    try {
      if (id) {
        await updateFilme(id, form);
      } else {
        await createFilme(form);
      }
      navigate('/'); 
    } catch (error) {
      alert("Erro ao salvar o filme.");
    }
  };

  return (
    <div style={{ 
      padding: '30px', 
      maxWidth: '600px', 
      margin: '0 auto', 
      backgroundColor: 'var(--card-bg)', 
      borderRadius: '12px', 
      border: '1px solid var(--border-color)',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ marginBottom: '20px', color: 'var(--text-color)' }}>
        {id ? "✏️ Editar Filme" : "🎬 Novo Filme"}
      </h2>
      
      <form onSubmit={handleSalvar} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 250px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>Título:</label>
            <input type="text" name="titulo" value={form.titulo} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', boxSizing: 'border-box' }} />
          </div>
          <div style={{ flex: '1 1 250px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>Diretor:</label>
            <input type="text" name="diretor" value={form.diretor} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', boxSizing: 'border-box' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 150px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>Ano:</label>
            <input type="number" name="ano" value={form.ano} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', boxSizing: 'border-box' }} />
          </div>
          <div style={{ flex: '1 1 150px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>Nota (ex: 8.5):</label>
            <input type="text" name="nota" value={form.nota} onChange={handleChange} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', boxSizing: 'border-box' }} />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>URL da Capa do Filme:</label>
          <input type="text" name="imagem" value={form.imagem} onChange={handleChange} placeholder="https://exemplo.com/imagem.jpg" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-color)' }}>Sinopse / Descrição:</label>
          <textarea name="descricao" value={form.descricao} onChange={handleChange} rows="4" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)', resize: 'vertical', boxSizing: 'border-box' }}></textarea>
        </div>

        <div style={{ marginTop: '15px', display: 'flex', gap: '15px' }}>
          <button type="submit" style={{ flex: 1, background: 'var(--accent-color)', color: '#000', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '1rem' }}>
            Salvar
          </button>
          <button type="button" onClick={() => navigate('/')} style={{ flex: 1, background: '#6c757d', color: '#fff', border: 'none', padding: '12px', borderRadius: '6px', fontSize: '1rem' }}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FilmeFormPage;