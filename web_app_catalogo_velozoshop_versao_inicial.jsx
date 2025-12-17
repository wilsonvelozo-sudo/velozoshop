import { ShoppingCart, MessageCircle } from 'lucide-react';

export default function VelozoshopCatalog() {
  const products = [
    {
      id: 1,
      name: 'Redmi A5 64/3GB',
      price: 'R$ 880,00',
      category: 'Smartphone',
      description: 'Smartphone Redmi A5 com 64GB de armazenamento e 3GB de RAM.'
    },
    {
      id: 2,
      name: 'Redmi A5 128/4GB',
      price: 'R$ 940,00',
      category: 'Smartphone',
      description: 'Versão com mais espaço e desempenho, ideal para o dia a dia.'
    },
    {
      id: 3,
      name: 'Redmi 13X 256/8GB',
      price: 'R$ 1.250,00',
      category: 'Smartphone',
      description: 'Modelo avançado com alto desempenho e grande capacidade.'
    }
  ];

  const whatsappNumber = '5596984094450';

  const sendWhatsApp = (product) => {
    const text = `Olá! Tenho interesse no produto ${product.name} (${product.price}) pelo catálogo Velozoshop.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-green-500">Velozoshop</h1>
        <p className="text-gray-400">Tecnologia que acompanha sua velocidade</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-zinc-900 rounded-2xl p-4 shadow-lg">
            <div className="h-40 bg-zinc-800 rounded-xl mb-4 flex items-center justify-center">
              <span className="text-gray-500">Imagem do produto</span>
            </div>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-green-400 font-bold mb-2">{product.price}</p>
            <p className="text-sm text-gray-400 mb-4">{product.description}</p>

            <div className="flex gap-2">
              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl flex items-center justify-center gap-2">
                <ShoppingCart size={18} /> Carrinho
              </button>
              <button
                onClick={() => sendWhatsApp(product)}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-xl flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} /> WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
