import bannerImg from "../../../assets/images/bannerImg.jpg";

const Banner = () => (
  <div className="flex flex-col md:flex-row w-full h-auto md:h-64 rounded overflow-hidden shadow-md">
    {/* Left Section */}
    <div className="flex flex-col justify-center items-start px-4 py-8 md:px-8 bg-[#efd3b6] w-full md:w-1/2 h-auto md:h-full">
      <h1 className="text-2xl md:text-3xl font-bold mb-3 text-black leading-tight">
        Craft Hub: Your Partner In
        <br />
        Manufacturing Excellence
      </h1>
      <p className="mb-6 max-w-md text-sm md:text-base text-black">
        We specialize in delivering high-quality, customized manufacturing
        solutions to meet your business needs. From concept to completion, we
        ensure precision and efficiency.
      </p>
      <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
        <button className="bg-[#0a174e] text-white px-8 py-2 rounded-md border-2 border-[#0a174e] text-lg md:text-xl transition focus:outline-none w-full md:w-auto">
          Shop Now
        </button>
        <button className="bg-transparent text-black px-8 py-2 rounded-md border-2 border-[#0a174e] text-lg md:text-xl transition focus:outline-none w-full md:w-auto">
          <a href="/customize-order">Customize Order</a>
        </button>
      </div>
    </div>
    {/* Right Section */}
    <div className="w-full md:w-1/2 h-48 md:h-full">
      <img
        src={bannerImg}
        alt="Modern manufacturing factory with sewing machines and colorful fabrics"
        className="object-cover w-full h-full"
      />
    </div>
  </div>
);

export default Banner;
