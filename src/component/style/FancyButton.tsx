// src/components/Footer.tsx
import Link from "next/link";

export default function Pooter() {
  return (
    <footer className="bg-[#0b0d17] text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold text-white">ShopFusion</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Creative solutions for your business.  
            Professional design & development services to help your brand shine.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Get in Touch</h3>
          <p className="text-sm">Email: hello@shopfusion.com</p>
          <p className="text-sm mb-4">Phone: +1 (555) 123-4567</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" aria-label="Twitter" className="hover:text-white">🐦</a>
            <a href="#" aria-label="Facebook" className="hover:text-white">📘</a>
            <a href="#" aria-label="Instagram" className="hover:text-white">📸</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-6">
        <p className="text-center text-sm text-gray-400 py-4">
          © {new Date().getFullYear()} ShopFusion Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}





// "use client";

// import Link from "next/link";
// import {
//   Facebook,
//   Instagram,
//   Github,
//   Youtube,
//   Twitter,
// } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-[#0f172a] text-gray-300">
//       <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
//         {/* ===== Top Section ===== */}
//         <div className="grid gap-10 md:gap-20 lg:gap-48 sm:grid-cols-2 lg:flex justify-center">
//           {/* Brand / Logo column */}
//           <div className="sm:col-span-2 lg:col-span-1">
//             {/* <Image src="/logo.svg" alt="logo" width={120} height={40}/> */}
//             <h2 className="text-2xl font-bold text-white">ShopFusion</h2>
//             <p className="mt-3 text-sm leading-relaxed max-w-xs whitespace-nowrap">
//               Creative solutions for your business. <br />
//               Professional design  development services <br/> to help your brand shine.
//             </p>
//           </div>

//           {/* Company */}
//           <div>
//             <h3 className="text-white font-semibold mb-4">Company</h3>
//             <ul className="space-y-2">
//               <li><Link href="/about" className="hover:text-white">About</Link></li>
//               <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
//               <li><Link href="/jobs" className="hover:text-white">Jobs</Link></li>
//               <li><Link href="/press" className="hover:text-white">Press</Link></li>
//             </ul>
//           </div>

//           {/* Solutions */}
//           <div>
//             <h3 className="text-white font-semibold mb-4">Solutions</h3>
//             <ul className="space-y-2">
//               <li><Link href="#" className="hover:text-white">Marketing</Link></li>
//               <li><Link href="#" className="hover:text-white">Analytics</Link></li>
//               <li><Link href="#" className="hover:text-white">Automation</Link></li>
//               <li><Link href="#" className="hover:text-white">Commerce</Link></li>
//               <li><Link href="#" className="hover:text-white">Insights</Link></li>
//             </ul>
//           </div>

//           {/* Legal */}
//           <div>
//             <h3 className="text-white font-semibold mb-4">Legal</h3>
//             <ul className="space-y-2">
//               <li><Link href="/terms" className="hover:text-white whitespace-nowrap">Terms of service</Link></li>
//               <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
//               <li><Link href="/license" className="hover:text-white">License</Link></li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
//             <p className="text-sm whitespace-nowrap">
//               Email:{" "}
//               <Link href="mailto:hello@shopfusion.com" className="hover:text-white">
//                 hello@shopfusion.com
//               </Link>
//             </p>
//             <p className="text-sm whitespace-nowrap">Phone: +1&nbsp;(555)&nbsp;123-4567</p>
//             <p className="text-sm whitespace-nowrap">Address: sec6b-1</p>
//           </div>
//         </div>

//         {/* ===== Newsletter ===== */}
//         <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//           <div>
//             <h4 className="text-white font-semibold">Subscribe to our newsletter</h4>
//             <p className="text-sm text-gray-400">
//               The latest news, articles, and resources, sent to your inbox weekly.
//             </p>
//           </div>
//           <form className="flex w-full max-w-md">
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="flex-1 rounded-l-md bg-gray-800 border border-gray-700 px-4 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//             <button
//               type="submit"
//               className="rounded-r-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
//             >
//               Subscribe
//             </button>
//           </form>
//         </div>

//         {/* ===== Bottom ===== */}
//         <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between">
//           <p className="text-sm text-gray-400">
//             © 2024 ShopFusion, Inc. All rights reserved.
//           </p>
//           <div className="flex space-x-6 mt-4 md:mt-0">
//             <Link href="#" className="hover:text-white"><Facebook size={20} /></Link>
//             <Link href="#" className="hover:text-white"><Instagram size={20} /></Link>
//             <Link href="#" className="hover:text-white"><Twitter size={20} /></Link>
//             <Link href="#" className="hover:text-white"><Github size={20} /></Link>
//             <Link href="#" className="hover:text-white"><Youtube size={20} /></Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
