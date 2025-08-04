import CategoryCard from './CategoryCard';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    title: 'Sarees',
    image: 'https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=400',
    link: '/products/categories/sarees',
  },
  {
    title: 'Shirts',
    image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&w=400',
    link: '/products/categories/shirts',
  },
  {
    title: 'Dhothi',
    image: 'https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=400',
    link: '/products/categories/dhothi',
  },
];

const Categories = () => {
  const navigate = useNavigate();
  return (
    <div className="px-2 md:px-4 py-8 md:py-12 bg-[#ededed] w-full">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-10 text-center text-black">Shop by Categories</h2>
      <div className="flex flex-col md:flex-row gap-6 md:gap-12 justify-center items-center">
        <CategoryCard
          key="all-products"
          image="https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&w=400"
          title="All Products"
          onClick={() => navigate('/products')}
        />
        {categories.map((cat) => (
          <CategoryCard
            key={cat.title}
            image={cat.image}
            title={cat.title}
            onClick={() => navigate(cat.link)}
          />
        ))}
      </div>
    </div>
  );
};

export default Categories; 