import { useNavigate } from 'react-router-dom';

const products = [
  {
    name: 'Banarasi tissue pattu saree',
    image: 'https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=400',
    badge: true,
    link: '/products/categories/sarees',
  },
  {
    name: 'Kerala Theyyam Shirt',
    image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&w=400',
    badge: false,
    link: '/products/categories/shirts',
  },
  {
    name: 'Kerala Kasavu Dhothi With Ajrkh patch Border',
    image: 'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&w=400',
    badge: false,
    link: '/products/categories/dhothi',
  },
  {
    name: 'Golden Set Saree',
    image: 'https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=400',
    badge: true,
    link: '/products/categories/sarees',
  },
  {
    name: 'Kerala Kasavu Dhothi With Ajrkh patch Border',
    image: 'https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&w=400',
    badge: false,
    link: '/products/categories/dhothi',
  },
  {
    name: 'Banarasi tissue pattu saree',
    image: 'https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=400',
    badge: true,
    link: '/products/categories/sarees',
  },
];

const WholesaleFavorites = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#06194A] text-white py-10 md:py-14 px-2 md:px-4 flex flex-col items-center min-h-screen">
      <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3 text-center">Fast-Moving Wholesale Favorites</h2>
      <p className="mb-6 md:mb-10 text-center text-base md:text-xl font-normal">Discover top-selling styles your customers are asking for!</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 mb-8 md:mb-12">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="relative w-48 h-48 md:w-64 md:h-64 rounded overflow-hidden shadow-lg bg-white/5 mx-auto cursor-pointer hover:scale-105 transition"
            onClick={() => navigate(product.link)}
            role="button"
            tabIndex={0}
            onKeyPress={e => { if (e.key === 'Enter') navigate(product.link); }}
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {/* Gold badge */}
            {product.badge && (
              <div className="absolute top-0 left-0 m-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
                <span className="text-xs font-bold text-[#06194A]">★</span>
              </div>
            )}
            {/* Name overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white bg-opacity-80 text-gray-900 text-center px-2 py-2 text-xs md:text-base font-semibold w-11/12 rounded">
                {product.name}
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        className="border-2 border-white text-white px-8 md:px-12 py-2 md:py-3 rounded text-base md:text-xl hover:bg-white hover:text-[#06194A] transition font-semibold mt-2 md:mt-4 w-fit"
        onClick={() => navigate('/products')}
      >
        View More
      </button>
    </div>
  );
};

export default WholesaleFavorites; 