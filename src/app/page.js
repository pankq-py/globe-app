import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Welcome</h1>
        <p className="text-xl text-slate-300 mb-12">Explore our globe or get in touch</p>
        
        <div className="flex gap-6 justify-center flex-col sm:flex-row">
          <Link
            href="/world"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            🌍 Explore Globe
          </Link>
          
          <Link
            href="/contact"
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            ✉️ Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
