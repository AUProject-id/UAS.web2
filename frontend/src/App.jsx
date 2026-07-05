import { useState, useEffect } from 'react';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');
  
  // State untuk komentar
  const [username, setUsername] = useState('');
  const [commentText, setCommentText] = useState('');
  const [activeRecipeId, setActiveRecipeId] = useState(null);

  const API_URL = 'http://localhost:8000/api/recipes';

  // 1. Ambil data resep dari Backend
  const fetchRecipes = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setRecipes(data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  // 2. Fungsi Tambah Resep
  const handleSubmitRecipe = async (e) => {
    e.preventDefault();
    if (!title || !ingredients || !steps) return alert("Semua kolom harus diisi!");

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, ingredients, steps })
      });
      if (res.ok) {
        setTitle('');
        setIngredients('');
        setSteps('');
        fetchRecipes(); // Refresh daftar resep
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 3. Fungsi Tambah Komentar
  const handleSubmitComment = async (e, recipeId) => {
    e.preventDefault();
    if (!username || !commentText) return alert("Nama dan komentar tidak boleh kosong!");

    try {
      const res = await fetch(`${API_URL}/${recipeId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, comment_text: commentText })
      });
      if (res.ok) {
        setUsername('');
        setCommentText('');
        setActiveRecipeId(null);
        fetchRecipes(); // Refresh untuk memunculkan komentar baru
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '850px', margin: '0 auto', backgroundColor: '#fffcf9', minHeight: '100vh' }}>
      <header style={{ borderBottom: '3px solid #f97316', paddingBottom: '15px', marginBottom: '25px', textAlign: 'center' }}>
        <h1 style={{ color: '#f97316', margin: '0', fontSize: '2.2rem' }}>🍳 Proyek UAS: DapurKita</h1>
        <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '1.1rem' }}>Berbagi Resep Makanan Tradisional Nusantara</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '25px' }}>
        {/* Form Tambah Resep */}
        <div style={{ background: '#fff', padding: '25px', borderRadius: '12px', border: '1px solid #ffe1cc', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <h2 style={{ color: '#ea580c', marginTop: '0', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>📝 Tambah Resep Baru</h2>
          <form onSubmit={handleSubmitRecipe} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', color: '#333' }}>Nama Masakan</label>
              <input 
                type="text" 
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '6px' }}
                placeholder="Contoh: Nasi Goreng Kampung"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', color: '#333' }}>Bahan-Bahan</label>
              <textarea 
                rows="3"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '6px' }}
                placeholder="Urai dengan koma (Contoh: kecap, nasi, bawang)"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', color: '#333' }}>Langkah Pembuatan</label>
              <textarea 
                rows="4"
                style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '6px' }}
                placeholder="1. Haluskan bumbu... 2. Tumis..."
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
              />
            </div>
            <button type="submit" style={{ background: '#f97316', color: '#fff', border: 'none', padding: '12px', fontWeight: 'bold', cursor: 'pointer', borderRadius: '6px', fontSize: '1rem', transition: '0.2s' }}>
              Simpan Resep
            </button>
          </form>
        </div>

        {/* Daftar Resep Menu */}
        <div style={{ marginTop: '15px' }}>
          <h2 style={{ color: '#222', borderBottom: '2px solid #ddd', paddingBottom: '5px' }}>Daftar Resep Menu</h2>
          {recipes.length === 0 ? (
            <div style={{ background: '#fff', padding: '30px', borderRadius: '12px', border: '1px solid #eee', textAlign: 'center', color: '#999' }}>
              Belum ada resep terdaftar. Yuk, jadi yang pertama berbagi!
            </div>
          ) : (
            recipes.map((recipe) => (
              <div key={recipe.id} style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #ffe1cc', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <h3 style={{ color: '#ea580c', margin: '0 0 10px 0', fontSize: '1.6rem' }}>{recipe.title}</h3>
                
                <div style={{ marginBottom: '10px' }}>
                  <h4 style={{ margin: '0 0 4px 0', color: '#444' }}>🛒 Bahan-bahan:</h4>
                  <p style={{ margin: '0', color: '#666', whiteSpace: 'pre-line', fontSize: '0.95rem' }}>{recipe.ingredients}</p>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <h4 style={{ margin: '0 0 4px 0', color: '#444' }}>👨‍🍳 Langkah Membuat:</h4>
                  <p style={{ margin: '0', color: '#666', whiteSpace: 'pre-line', fontSize: '0.95rem' }}>{recipe.steps}</p>
                </div>

                <hr style={{ border: '0', borderTop: '1px solid #ffe1cc', margin: '15px 0' }} />

                {/* Bagian Komentar */}
                <div>
                  <h4 style={{ margin: '0 0 8px 0', color: '#777', fontSize: '0.9rem' }}>💬 Komentar Netizen:</h4>
                  {recipe.Comments && recipe.Comments.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
                      {recipe.Comments.map((comment) => (
                        <div key={comment.id} style={{ background: '#fcf8f5', padding: '8px 12px', borderRadius: '6px', fontSize: '0.9rem', borderLeft: '3px solid #f97316' }}>
                          <strong style={{ color: '#ea580c' }}>{comment.username}: </strong>
                          <span style={{ color: '#444' }}>{comment.comment_text}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.85rem', color: '#999', italic: 'true', margin: '0 0 10px 0' }}>Belum ada komentar.</p>
                  )}

                  {/* Form Tambah Komentar */}
                  {activeRecipeId === recipe.id ? (
                    <form onSubmit={(e) => handleSubmitComment(e, recipe.id)} style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: '#fff6f0', padding: '12px', borderRadius: '8px', border: '1px solid #ffd8bf' }}>
                      <input 
                        type="text" 
                        placeholder="Nama kamu" 
                        style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                      <textarea 
                        placeholder="Tulis komentar..." 
                        rows="2" 
                        style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                      />
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.8rem' }}>Kirim</button>
                        <button type="button" onClick={() => setActiveRecipeId(null)} style={{ background: '#94a3b8', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Batal</button>
                      </div>
                    </form>
                  ) : (
                    <button 
                      onClick={() => setActiveRecipeId(recipe.id)}
                      style={{ background: 'none', border: 'none', color: '#f97316', fontWeight: 'bold', cursor: 'pointer', padding: '0', fontSize: '0.85rem', textDecoration: 'underline' }}
                    >
                      + Tulis Komentar
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;