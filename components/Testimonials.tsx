import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
  {/* Floating meme decorations */}
  <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">😂</div>
  <div className="absolute bottom-20 right-20 text-6xl opacity-20 animate-pulse">🔥</div>
  <div className="absolute top-40 right-10 text-5xl opacity-15 rotate-12">💯</div>
  
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="text-center mb-16 relative">
      <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-bold uppercase tracking-wider shadow-lg transform -rotate-2">
        Viral Success Stories
      </div>
      <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
        Meme Creators
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
          Love Cool Dude
        </span>
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Join thousands of content creators who&apos;ve gone viral with AI-powered memes
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Testimonial 1 - Top performer */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-purple-200">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform rotate-12">
          2.3M views! 🚀
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Marcus Chen"
              className="rounded-full border-4 border-purple-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Marcus Chen</h3>
            <p className="text-purple-600 font-semibold text-sm">TikTok Creator • 890K followers</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Generated a <span className="font-bold text-purple-600">trending Taylor Swift meme</span> during the Eras Tour that got 2.3M views in 48 hours. Cool Dude caught the moment perfectly with the &apos;me explaining&apos; format. My engagement rate jumped <span className="font-bold text-orange-600">340%</span> that week!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
            Viral Content
          </span>
          <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold">
            Perfect Timing
          </span>
        </div>
      </div>

      {/* Testimonial 2 - Business success */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-pink-200">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-pink-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform -rotate-12">
          87% CTR 📈
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Sarah Martinez"
              className="rounded-full border-4 border-pink-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Sarah Martinez</h3>
            <p className="text-pink-600 font-semibold text-sm">Social Media Manager • Tech Startup</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Used Cool Dude for our <span className="font-bold text-pink-600">AI product launch</span> during the ChatGPT hype. Created 12 memes in 30 minutes that referenced current tech drama. Our LinkedIn engagement went from 2% to <span className="font-bold text-orange-600">87% click-through rate</span>. Best marketing tool we&apos;ve found!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold">
            B2B Marketing
          </span>
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
            Time Saver
          </span>
        </div>
      </div>

      {/* Testimonial 3 - Community builder */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-orange-200">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-orange-400 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform rotate-12">
          15K shares 💥
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Jake Thompson"
              className="rounded-full border-4 border-orange-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Jake Thompson</h3>
            <p className="text-orange-600 font-semibold text-sm">Reddit Moderator • r/memes</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Made a <span className="font-bold text-orange-600">Barbenheimer meme</span> the day both movies dropped using Cool Dude&apos;s trending detector. Posted it on Reddit and got <span className="font-bold text-pink-600">15K shares, 8 Reddit awards</span>. The AI knew exactly which format would hit. I&apos;ve created 50+ viral memes since!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
            Community Growth
          </span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
            Trend Spotter
          </span>
        </div>
      </div>

      {/* Testimonial 4 - Brand account */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-blue-200 md:col-span-2 lg:col-span-1">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform -rotate-12">
          Brand Win 🏆
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Emily Rodriguez"
              className="rounded-full border-4 border-blue-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Emily Rodriguez</h3>
            <p className="text-blue-600 font-semibold text-sm">Brand Manager • Major Fast Food Chain</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Cool Dude helped us ride the <span className="font-bold text-blue-600">Wednesday Addams trend</span> with a perfectly timed meme about our new menu item. Generated <span className="font-bold text-purple-600">500K impressions</span> and our legal team actually approved it in 2 hours because it hit the cultural moment just right. Game changer for brand social!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
            Brand Safe
          </span>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
            Fast Approval
          </span>
        </div>
      </div>

      {/* Testimonial 5 - Student creator */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-green-200 md:col-span-2 lg:col-span-1">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-green-400 to-teal-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform rotate-12">
          First viral! 🎉
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Alex Kim"
              className="rounded-full border-4 border-green-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Alex Kim</h3>
            <p className="text-green-600 font-semibold text-sm">College Student • Aspiring Creator</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Never went viral before Cool Dude. Made a <span className="font-bold text-green-600">college finals meme during exam season</span> that resonated with students everywhere. Got <span className="font-bold text-teal-600">600K views on Instagram</span> and gained 12K followers overnight. Now brands are reaching out for collabs!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
            First Timer
          </span>
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">
            Life Changing
          </span>
        </div>
      </div>

      {/* Testimonial 6 - Newsletter writer */}
      <div className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-indigo-200 md:col-span-2 lg:col-span-1">
        <div className="absolute -top-4 -right-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transform -rotate-12">
          3x open rate 📧
        </div>
        
        <div className="flex items-start gap-4 mb-6">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" 
              width={64} 
              height={64} 
              alt="Priya Patel"
              className="rounded-full border-4 border-indigo-300 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
              ✓
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Priya Patel</h3>
            <p className="text-indigo-600 font-semibold text-sm">Newsletter Writer • 45K subscribers</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-xl">⭐</span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            "Adding Cool Dude memes to my weekly newsletter about the <span className="font-bold text-indigo-600">Silicon Valley Bank collapse</span> and other finance news made my content instantly shareable. Open rates went from <span className="font-bold text-purple-600">22% to 67%</span>. Readers actually forward my emails now!"
          </p>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">
            Email Marketing
          </span>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
            Shareability
          </span>
        </div>
      </div>
    </div>

    {/* Bottom Stats */}
    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
      <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-purple-200">
        <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
          50M+
        </div>
        <div className="text-gray-600 font-semibold">Total Views</div>
      </div>
      <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-pink-200">
        <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-orange-600 mb-2">
          125K+
        </div>
        <div className="text-gray-600 font-semibold">Memes Created</div>
      </div>
      <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-orange-200">
        <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-2">
          4.9★
        </div>
        <div className="text-gray-600 font-semibold">Average Rating</div>
      </div>
      <div className="text-center p-6 bg-white rounded-2xl shadow-lg border-2 border-green-200">
        <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 mb-2">
          2.5x
        </div>
        <div className="text-gray-600 font-semibold">Viral Rate</div>
      </div>
    </div>
  </div>
</section>
  );
}