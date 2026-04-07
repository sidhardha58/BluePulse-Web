import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div
        className="h-[90vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('/Water4.png')" }}
      >
        {/* Overlay */}
        <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Welcome to the Water Monitoring Project
          </h1>

          <p className="text-gray-200 text-lg mb-6">
            Ensuring water quality and safety for a better tomorrow.
          </p>

          <Link href="/about">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition cursor-pointer">
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
