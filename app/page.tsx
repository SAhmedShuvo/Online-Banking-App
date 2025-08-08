
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#191f36] min-h-screen flex items-center justify-center px-10">
      <div className="max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between space-y-8 md:space-y-0">
        {/* Left Text Content */}
        <div className="text-white max-w-xl text-center md:text-left space-y-4">
          <h3 className="text-lg text-blue-400 font-medium">
            Bank Smart. Bank Secure. Welcome to NeoTrust.
          </h3>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Make Your Online Banking Experience Wonderful.
          </h1>
          <p className="text-gray-300 text-base">
            NeoTrust ensures every transaction is fast, secure, and hassle-free.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-6">
            <Link href="/register">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition">
              Register
            </button> </Link>
            <Link href="/login">
            <button className="bg-white hover:bg-gray-100 text-blue-700 px-6 py-2 rounded-md transition">
              Login
            </button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <Image
            src="/homeimg.png"
            alt="HeroImage"
            height={400}
            width={400}
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
