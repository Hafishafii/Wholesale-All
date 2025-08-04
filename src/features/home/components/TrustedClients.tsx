const testimonials = [
  {
    review:
      'Excellent quality and fast delivery! The sarees were exactly as shown, and my boutique customers love them. I\'ve reordered twice already!',
    client: 'Anjali Verma, AV Silks & Styles, Mumbai',
  },
  {
    review:
      'We were able to customize mundus for our store branding — very professional and affordable. The fabric quality is unbeatable for the price!',
    client: 'Jithin Thomas, Mund Bazaar, Kochi',
  },
];

const StarRow = () => (
  <div className="flex mb-2">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className="w-5 h-5 text-yellow-400"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
      </svg>
    ))}
  </div>
);

const TrustedClients = () => {
  return (
    <div className="bg-[#f5f6fa] py-10 md:py-14 px-2 md:px-4 flex flex-col items-center w-full">
      <div className="w-full max-w-6xl flex flex-col md:flex-row md:justify-between items-center mb-6 md:mb-10 relative">
        <h2 className="text-2xl md:text-4xl font-bold text-black text-center w-full md:w-auto">Trusted Clients</h2>
        <a href="#" className="text-base md:text-lg text-black font-semibold hover:underline mt-2 md:mt-0 md:absolute md:right-0">View More</a>
      </div>
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full max-w-6xl justify-center items-center">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-5 md:p-8 border border-gray-300 w-full max-w-xl min-w-[240px] md:min-w-[340px]">
            <StarRow />
            <p className="text-gray-900 text-sm md:text-base mb-3 md:mb-4">“{t.review}”</p>
            <p className="text-black text-sm md:text-base font-bold">— {t.client}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustedClients; 