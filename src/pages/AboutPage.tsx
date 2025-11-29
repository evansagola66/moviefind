import { Film, Heart, Search, Zap } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Search,
      title: 'Discover Movies',
      description: 'Browse through thousands of movies from various genres and eras. Use our powerful search and filter tools to find exactly what you\'re looking for.',
    },
    {
      icon: Heart,
      title: 'Save Favorites',
      description: 'Build your personal collection by saving movies to your favorites. Your selections are stored locally and persist across sessions.',
    },
    {
      icon: Zap,
      title: 'Fast & Simple',
      description: 'Clean, modern interface with zero distractions. Get movie information quickly without unnecessary complexity.',
    },
    {
      icon: Film,
      title: 'Detailed Information',
      description: 'Access comprehensive movie details including ratings, release dates, genres, runtime, and full descriptions.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-black text-white py-20 border-b-4 border-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">ABOUT MOVIEFIND</h1>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
            A clean, modern movie recommendation application designed for film enthusiasts who value simplicity and functionality.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="border-4 border-black p-8 md:p-12 bg-gray-50">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            MovieFind was created to provide a straightforward, no-nonsense way to discover and organize movies. We believe that finding your next favorite film shouldn't require navigating through cluttered interfaces or dealing with overwhelming features.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our focus is on delivering essential functionality with a distinctly human-crafted aesthetic—sharp edges, solid colors, and intentional design choices that prioritize usability over trends.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gray-50 border-y-4 border-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white border-4 border-black p-8">
                  <div className="bg-black text-white w-14 h-14 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technology Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Built With Care</h2>
        <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
          <p>
            MovieFind is built with modern web technologies including React, TypeScript, and Tailwind CSS. We leverage The Movie Database (TMDB) API to provide accurate, up-to-date movie information.
          </p>
          <p>
            All favorites are stored locally in your browser, ensuring your data stays private and accessible even without an internet connection. No accounts, no tracking, no complications.
          </p>
          <p>
            The design philosophy embraces geometric precision with zero border radius throughout, creating a sharp, distinctive aesthetic that stands apart from the rounded corners dominating modern web design.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-black text-white py-16 border-t-4 border-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Exploring</h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to discover your next favorite movie?
          </p>
          <a
            href="/"
            className="inline-block px-8 py-4 bg-white text-black font-bold hover:bg-gray-200 transition-colors text-lg"
          >
            Browse Movies
          </a>
        </div>
      </div>
    </div>
  );
}
