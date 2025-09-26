import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { FaPalette, FaVideo, FaUserAlt, FaLaptopCode } from "react-icons/fa"

export default function Services() {
  return (
    <section className="px-6 py-20 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 gap-8 xl:gap-x-20 xl:gap-y-10">
          {/* Logo & Branding */}
          <Link href={"/services/graphics"}>
            <Card className="p-6 py-8 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <FaPalette className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Stream Graphics</h3>
                  Eye-catching banners, overlays, and alerts for streamers.
                <p className="text-gray-600">
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Stream Graphics */}
          <Link href={"/"}>
            <Card className="p-8 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <FaVideo className="w-10 h-10 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Character Design</h3>
                <p className="text-gray-600 leading-relaxed">
                  Unique and memorable character illustrations for your brand.
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Character Design */}
          <Link href={""}>
            <Card className="p-8 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <FaUserAlt className="w-10 h-10 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Logo & Branding</h3>
                  Custom logos and brand solutions tailored to your needs.
                <p className="text-gray-600 leading-relaxed">
                </p>
              </CardContent>
            </Card>
          </Link>

          {/* Web Development */}
          <Link href={""}>
            <Card className="p-8 hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <FaLaptopCode className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Web Development</h3>
                <p className="text-gray-600 leading-relaxed">
                  Responsive and modern websites, built to your specifications.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  )
}
