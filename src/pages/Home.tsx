import {
  Banner,
  Categories,
  TrustedClients,
  WholesaleFavorites,
  WhyChooseUs,
} from "../features/home";
import Footer from "../components/common/Footer";
import HeaderLayout from "../components/layouts/HeaderLayout";

const Home = () => {
  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100">
        <Banner />
        <Categories />
        <WholesaleFavorites />
        <WhyChooseUs />
        <TrustedClients />
        <Footer />
      </div>
    </HeaderLayout>
  );
};

export default Home;
