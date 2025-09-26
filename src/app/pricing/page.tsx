
export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Pricing Plans code yahin se start */}
      <h1 className="text-4xl font-extrabold text-center mb-2">Pricing Plans</h1>
      <p className="text-center text-gray-600 mb-10">
        Choose the right plan for your needs
      </p>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Starter</h2>
          <p className="text-3xl font-extrabold mb-6">$50 - 100</p>
          <ul className="text-left space-y-3 text-gray-700">
            <li>✓ 1 Logo</li>
            <li>✓ 1 Banner</li>
            <li>✓ 3 Paneis</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Standard</h2>
          <p className="text-3xl font-extrabold mb-6">$150 - 250</p>
          <ul className="text-left space-y-3 text-gray-700">
            <li>✓ Logo + Full Overlay Package</li>
            <li>✓ 1 Character Illustration</li>
            <li>✓ Animated screens</li>
            <li>✓ 4 revisions</li>
            <li>✓ 3 Static erno-tes</li>
          </ul>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Premium</h2>
          <p className="text-3xl font-extrabold mb-6">$350 - 500+</p>
          <ul className="text-left space-y-3 text-gray-700">
            <li>✓ Complete Branding Pack</li>
            <li>✓ 2 Character Illustrations</li>
            <li>✓ Advanced animated scenes</li>
            <li>✓ Priority delivery</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
          Request Custom Design
        </button>

      </div>
    </div>
  );
}
