const Home = () => {
  const destinations = [
    { title: "Everest Base Camp", location: "Solu-Khumbu", price: "$1,200", img: "https://images.unsplash.com/photo-1585018913963-cef757758248" },
    { title: "Phewa Lake", location: "Pokhara", price: "$400", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa" },
    { title: "Boudhanath Stupa", location: "Kathmandu", price: "$200", img: "https://images.unsplash.com/photo-1505142468610-359e7d316be0" }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted className="absolute w-auto min-w-full min-h-full max-w-none">
           <source src="https://assets.mixkit.co/videos/preview/mixkit-top-aerial-shot-of-a-mountain-peak-1249-large.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 text-center text-white bg-black/30 p-12 backdrop-blur-sm rounded-3xl">
          <h1 className="text-7xl font-black mb-4">NEPAL</h1>
          <p className="text-2xl font-light tracking-widest">ONCE IS NOT ENOUGH</p>
          <button className="mt-8 bg-red-600 hover:bg-white hover:text-red-600 px-10 py-4 rounded-full font-bold transition duration-300 transform hover:scale-110">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-10 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12 italic">Top Experiences</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {destinations.map((dest, i) => (
            <div key={i} className="relative group cursor-pointer rounded-xl overflow-hidden shadow-xl">
              <img src={dest.img} className="w-full h-80 object-cover" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-bold">{dest.title}</h3>
                <p className="text-gray-300">{dest.location}</p>
                <div className="mt-2 text-red-400 font-bold">{dest.price} / person</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;