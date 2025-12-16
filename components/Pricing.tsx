export default function Pricing() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
  <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
    <h2 className="text-3xl font-bold text-gray-900 mb-2">Creative Business</h2>
    <p className="text-gray-600 mb-6">General</p>
    
    <div className="mb-8">
      <span className="text-5xl font-bold text-gray-900">$29</span>
      <span className="text-gray-600 ml-2">one-time payment</span>
    </div>

    <ul className="space-y-4 mb-8">
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">AI-powered meme generation from trending events</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">Access to popular meme templates</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">Real-time trend detection</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">One-click social sharing</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">Customizable text and styles</span>
      </li>
      <li className="flex items-start">
        <span className="text-blue-600 mr-3 mt-1">✓</span>
        <span className="text-gray-700">Community gallery of top memes</span>
      </li>
    </ul>

    <button onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=0f019d80-f20c-4f0b-b821-3a6cc5ffdcc9'} className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700">
      Get Your Website - $29
    </button>
  </div>
</section>
  );
}