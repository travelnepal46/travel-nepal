const About = () => {
  const features = [
    {
      title: "Himalayan Adventures",
      description: "Experience world-class trekking to Everest Base Camp, Annapurna Circuit, and many other breathtaking trails.",
      icon: "🏔️"
    },
    {
      title: "Rich Culture",
      description: "Explore ancient temples, UNESCO World Heritage Sites, and vibrant local traditions.",
      icon: "🛕"
    },
    {
      title: "Adventure Sports",
      description: "From white-water rafting to paragliding, Nepal offers thrilling activities for every adventurer.",
      icon: "🪂"
    },
    {
      title: "Spiritual Journeys",
      description: "Visit sacred pilgrimage sites including Lumbini (birthplace of Buddha) and Pashupatinath.",
      icon: "🕉️"
    }
  ];

  const stats = [
    { number: "8", label: "World Heritage Sites" },
    { number: "100+", label: "Trekking Routes" },
    { number: "30M+", label: "Happy Travelers" },
    { number: "50+", label: "Adventure Activities" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-700 to-red-900 text-white">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4 text-center">About Travel Nepal</h1>
          <p className="text-xl text-center text-red-100 max-w-2xl mx-auto">
            Your trusted guide to exploring the magical landscapes, ancient traditions, 
            and unforgettable adventures of Nepal.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Discover the Heart of the Himalayas</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Nepal is a land of remarkable diversity, from the world's highest peaks to lush green valleys 
            and ancient cultural heritage sites. Founded in 2024, Travel Nepal is dedicated to helping 
            travelers discover the magic of this beautiful Himalayan nation.
          </p>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Whether you're seeking an adrenaline-pumping adventure, a spiritual journey through ancient temples, 
            or simply want to immerse yourself in the warm hospitality of the Nepalese people, we are here 
            to make your dream Nepal trip a reality.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-red-600 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-red-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">Why Choose Travel Nepal?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We are committed to promoting sustainable tourism that benefits local communities while 
              preserving Nepal's natural beauty and cultural heritage. Every trip you book with us 
              supports local families and helps protect the Himalayas for future generations.
            </p>
            <div className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-semibold">
              Namaste! Welcome to Nepal 🇳🇵
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
