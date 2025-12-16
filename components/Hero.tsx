export default function Hero() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 overflow-hidden">
  {/* Animated background blobs */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
  </div>

  {/* Main content */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20">
    <div className="text-center mb-12">
      {/* Logo/Brand */}
      <div className="inline-flex items-center justify-center mb-8">
        <div className="bg-white rounded-2xl shadow-2xl p-4 transform hover:rotate-3 transition-transform duration-300">
          <span className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Cool Dude
          </span>
        </div>
      </div>

      {/* Headline */}
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
        Turn Trending Events Into
        <span className="block mt-2 bg-white text-transparent bg-clip-text">
          Viral Memes 🔥
        </span>
      </h1>

      {/* Subheadline */}
      <p className="text-xl sm:text-2xl text-white/95 max-w-3xl mx-auto mb-10 leading-relaxed font-medium drop-shadow">
        AI-powered meme magic that keeps you ahead of the curve. 
        Generate hilarious, shareable content from real-time trends in seconds.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
        <button 
          type="button"
          className="group relative px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 overflow-hidden w-full sm:w-auto"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Generate Your First Meme
            <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
        
        <button 
          type="button"
          className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-bold text-lg border-2 border-white hover:bg-white hover:text-purple-600 transition-all duration-300 hover:scale-105 shadow-xl w-full sm:w-auto"
        >
          See Examples 👀
        </button>
      </div>

      {/* Feature badges */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg transform hover:-translate-y-1 transition-transform">
          <span className="text-purple-600 font-bold flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            AI-Powered
          </span>
        </div>
        <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg transform hover:-translate-y-1 transition-transform">
          <span className="text-pink-600 font-bold flex items-center gap-2">
            <span className="text-2xl">📈</span>
            Real-Time Trends
          </span>
        </div>
        <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg transform hover:-translate-y-1 transition-transform">
          <span className="text-orange-600 font-bold flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            Instant Results
          </span>
        </div>
      </div>

      {/* Example meme showcase */}
      <div className="relative max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Meme Card 1 */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 hover:rotate-1 transition-all duration-300 group">
            <div className="relative h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="text-6xl mb-2">🐕</div>
                <p className="text-white font-black text-2xl uppercase tracking-wide drop-shadow-lg">
                  Such Trend
                  <br />
                  Very Viral
                </p>
              </div>
              <div className="absolute top-4 right-4 bg-green-400 text-green-900 font-bold px-3 py-1 rounded-full text-sm">
                Trending
              </div>
            </div>
            <div className="p-4 bg-white">
              <p className="text-gray-600 text-sm font-semibold">Generated from: Tech Conference 2024</p>
            </div>
          </div>

          {/* Meme Card 2 */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 hover:rotate-1 transition-all duration-300 group md:translate-y-6">
            <div className="relative h-64 bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="text-6xl mb-2">😎</div>
                <p className="text-white font-black text-2xl uppercase tracking-wide drop-shadow-lg">
                  Me After
                  <br />
                  Using This
                </p>
              </div>
              <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 font-bold px-3 py-1 rounded-full text-sm">
                Popular
              </div>
            </div>
            <div className="p-4 bg-white">
              <p className="text-gray-600 text-sm font-semibold">Generated from: Product Launch</p>
            </div>
          </div>

          {/* Meme Card 3 */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 hover:rotate-1 transition-all duration-300 group">
            <div className="relative h-64 bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
              <div className="text-center p-6">
                <div className="text-6xl mb-2">🚀</div>
                <p className="text-white font-black text-2xl uppercase tracking-wide drop-shadow-lg">
                  To The
                  <br />
                  Moon!
                </p>
              </div>
              <div className="absolute top-4 right-4 bg-orange-400 text-orange-900 font-bold px-3 py-1 rounded-full text-sm">
                Hot
              </div>
            </div>
            <div className="p-4 bg-white">
              <p className="text-gray-600 text-sm font-semibold">Generated from: Market Update</p>
            </div>
          </div>
        </div>

        {/* Floating stats */}
        <div className="mt-12 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 max-w-2xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-purple-600 mb-1">10K+</div>
              <div className="text-gray-600 font-semibold text-sm sm:text-base">Memes Created</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-pink-600 mb-1">500+</div>
              <div className="text-gray-600 font-semibold text-sm sm:text-base">Templates</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-orange-600 mb-1">24/7</div>
              <div className="text-gray-600 font-semibold text-sm sm:text-base">Trend Detection</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Custom animations */}
  <style jsx>{`
    @keyframes blob {
      0% {
        transform: translate(0px, 0px) scale(1);
      }
      33% {
        transform: translate(30px, -50px) scale(1.1);
      }
      66% {
        transform: translate(-20px, 20px) scale(0.9);
      }
      100% {
        transform: translate(0px, 0px) scale(1);
      }
    }
    .animate-blob {
      animation: blob 7s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
    .animation-delay-4000 {
      animation-delay: 4s;
    }
  `}</style>
</div>
  );
}