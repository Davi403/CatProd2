import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetalhesProduto() {
 const { id } = useParams();
 const [produtos, setProdutos] = useState(null);
 const [erro, setErro] = useState(false);
 const [carregando, setCarregando] = useState(true);

   useEffect(() => {
        fetch(` https://fakestoreapi.com/products/${id}`)
            .then((resposta) => {
                // Se a API retornar erro (ex: ID 99 não existe)
                if (!resposta.ok) {
                    throw new Error('Produto não encontrado');
                }
                return resposta.json();
            })
            .then((dados) => {
                setProdutos(dados);
                setCarregando(false);
            })
            .catch(() => {
                setErro(true);
                setCarregando(false);
            });
    }, [id]); 


  // 4. Tratamento de telas (Carregando e Erro)
  if (carregando) return <h2>Buscando detalhes do produto... 📦</h2>;
  
 
  if (erro || !produtos) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Produto não encontrado! 🚫</h2>
        <link to="/">Voltar para a loja</link>
      </div>
    );
  }

  // 5. Renderização do produto encontrado
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
      <img 
        src={produtos.image} 
        alt={produtos.title} 
        style={{ width: '300px', border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }} 
      />
      <div>
        <p style={{ textTransform: 'uppercase', color: '#888', fontSize: '12px' }}>{produtos.category}</p>
        <h1>{produtos.title}</h1>
        <h2 style={{ color: '#2ecc71', fontSize: '32px' }}>R$ {produtos.price.toFixed(2)}</h2>
        <p style={{ lineHeight: '1.6', color: '#555' }}>{produtos.description}</p>
        
        <p> ver produto <strong>Avaliação:</strong> {produtos.rating?.rate} / 5 ({produtos.rating?.count} avaliações)</p>

        <br />
        <Link to="/" style={{ textDecoration: 'none', background: '#333', color: '#fff', padding: '10px 20px', borderRadius: '4px' }}>
          ⬅ Voltar para a Loja
        </Link>
      </div>
    </div>
  );
}

export default DetalhesProduto;
