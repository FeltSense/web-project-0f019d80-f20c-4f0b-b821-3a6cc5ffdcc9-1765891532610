import Image from 'next/image';

export default function Services() {
  return (
    <section className="relative bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 py-20 md:py-32 overflow-hidden">
  {/* Playful background elements */}
  <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
  <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-300 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
  <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-300 rounded-full opacity-20 blur-2xl animate-pulse delay-500"></div>

  <div className="container mx-auto px-4 relative z-10">
    {/* Section Header */}
    <div className="text-center mb-16 md:mb-24">
      <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
        <span className="text-white font-bold text-sm tracking-wide">🚀 SUPERCHARGE YOUR MEME GAME</span>
      </div>
      <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
        Your Meme Arsenal,
        <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-600 bg-clip-text text-transparent"> Fully Loaded</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        From AI wizardry to viral sharing—everything you need to dominate the meme-sphere
      </p>
    </div>

    {/* Services Grid - Asymmetric Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 max-w-7xl mx-auto">
      
      {/* Service 1 - Large Featured */}
      <div className="lg:col-span-7 group relative bg-white rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border-4 border-transparent hover:border-purple-300 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
              🤖
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-gray-900">AI-Powered Meme Generation</h3>
              <p className="text-purple-600 font-semibold">The Brain Behind the Laughs</p>
            </div>
          </div>
          
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Our cutting-edge AI analyzes trending events in real-time and automatically generates relevant, hilarious memes. No creative block, just instant viral content that hits different.
          </p>
          
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
            <Image 
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" 
              width={800} 
              height={450} 
              alt="AI-powered meme generation interface showing trending topics being transformed into memes"
              className="w-full h-48 md:h-64 object-cover rounded-xl shadow-md"
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">Smart Context Analysis</span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-bold">Auto-Caption Magic</span>
            <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold">Instant Results</span>
          </div>
        </div>
      </div>

      {/* Service 2 - Medium */}
      <div className="lg:col-span-5 group relative bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
        
        <div className="relative z-10">
          <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">📱</div>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-4">Real-Time Trend Detection</h3>
          <p className="text-white/90 text-lg mb-6 leading-relaxed">
            Stay ahead of the curve. Our trend radar scans social media, news, and pop culture 24/7 to catch viral moments as they happen.
          </p>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-bold text-sm">LIVE TRENDING NOW</span>
            </div>
            <div className="space-y-2">
              <div className="bg-white/30 rounded-lg p-3 text-white text-sm font-semibold">🔥 Celebrity mishap at awards show</div>
              <div className="bg-white/30 rounded-lg p-3 text-white text-sm font-semibold">⚡ New tech gadget launch fails</div>
              <div className="bg-white/30 rounded-lg p-3 text-white text-sm font-semibold">🎬 Movie plot twist reactions</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-white font-bold">
            <span className="text-lg">Never Miss a Moment</span>
            <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300">→</span>
          </div>
        </div>
      </div>

      {/* Service 3 - Medium */}
      <div className="lg:col-span-5 group relative bg-white rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border-4 border-transparent hover:border-yellow-300 overflow-hidden">
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-tr from-yellow-400 to-orange-400 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-700"></div>
        
        <div className="relative z-10">
          <div className="text-5xl mb-4 group-hover:rotate-12 transition-transform duration-300">🎨</div>
          <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">Popular Meme Templates</h3>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Access our library of 10,000+ viral meme formats. From classics to fresh templates, we&apos;ve got the perfect canvas for every joke.
          </p>
          
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-xl flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 cursor-pointer shadow-md">
              😂
            </div>
            <div className="aspect-square bg-gradient-to-br from-yellow-200 to-orange-200 rounded-xl flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 cursor-pointer shadow-md">
              🤔
            </div>
            <div className="aspect-square bg-gradient-to-br from-green-200 to-teal-200 rounded-xl flex items-center justify-center text-2xl hover:scale-110 transition-transform duration-300 cursor-pointer shadow-md">
              💀
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200">
            <p className="text-gray-700 font-bold text-sm">✨ Updated daily with new trending formats</p>
          </div>
        </div>
      </div>

      {/* Service 4 - Large */}
      <div className="lg:col-span-7 group relative bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:rotate-12 transition-transform duration-300 flex-shrink-0">
              🚀
            </div>
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-black text-white mb-3">One-Click Social Sharing</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                From Cool Dude to trending topic in seconds. Share your memes directly to Instagram, Twitter, TikTok, and more with optimized formats for each platform.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center group-hover:bg-white/30 transition-colors duration-300">
              <div className="text-3xl mb-2">📘</div>
              <p className="text-white font-bold text-sm">Facebook</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center group-hover:bg-white/30 transition-colors duration-300">
              <div className="text-3xl mb-2">📸</div>
              <p className="text-white font-bold text-sm">Instagram</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center group-hover:bg-white/30 transition-colors duration-300">
              <div className="text-3xl mb-2">🐦</div>
              <p className="text-white font-bold text-sm">Twitter</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center group-hover:bg-white/30 transition-colors duration-300">
              <div className="text-3xl mb-2">🎵</div>
              <p className="text-white font-bold text-sm">TikTok</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-white/30 backdrop-blur-sm text-white rounded-full text-sm font-bold">Auto-resize for each platform</span>
            <span className="px-4 py-2 bg-white/30 backdrop-blur-sm text-white rounded-full text-sm font-bold">Optimal hashtags included</span>
            <span className="px-4 py-2 bg-white/30 backdrop-blur-sm text-white rounded-full text-sm font-bold">Schedule posts</span>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-16 md:mt-24 text-center">
      <div className="inline-block bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl border-4 border-purple-200">
        <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
          Ready to Go <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Viral?</span>
        </h3>
        <p className="text-gray-600 text-lg mb-6">
          Join thousands of meme creators making the internet laugh, one trend at a time
        </p>
        <button className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-600 text-white font-black text-lg rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300">
          Start Creating Free 🎨
        </button>
      </div>
    </div>
  </div>
</section>
  );
}