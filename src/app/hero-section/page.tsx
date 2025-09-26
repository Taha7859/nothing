import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center pb-16">
      {/* Hero Section */}
      <section className="relative w-full px-6 py-16 sm:py-20 bg-slate-900 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight">
              Creative Solutions
              <br />
              <span className="text-white">for Your Business</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              We provide professional design and development services to help your brand stand out.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-lg text-base sm:text-lg font-medium">
              Get started
            </Button>
          </div>

          {/* Logo/Graphic */}
          <div className="relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 sm:w-64 sm:h-64 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-orange-500 rounded-full opacity-20 blur-xl"></div>
                  <div className="absolute inset-6 sm:inset-8 bg-gradient-to-br from-blue-500 via-purple-600 to-orange-500 rounded-3xl flex items-center justify-center">
                    <span className="text-white font-bold text-6xl sm:text-8xl">S</span>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-4 right-8 w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="absolute bottom-8 left-4 w-5 h-5 sm:w-6 sm:h-6 bg-orange-500 rounded-full animate-pulse"></div>
              <div className="absolute top-1/2 left-0 w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
