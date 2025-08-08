'use client'
import { useUser } from "@/contexts/UserContext";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const { user, isLoggedIn, logout } = useUser();
  //console.log(user)
  const pathname = usePathname();
  
  // Only show navbar on home, login, register, about, and contact pages
  const publicPages = ['/', '/login', '/register', '/about', '/contact'];
  const isPublicPage = publicPages.includes(pathname);
  
  // Don't show navbar on dashboard pages
  if (pathname.includes('dashboard') && !isPublicPage) {
    return null;
  }

  return (
    <nav className="shadow-md bg-[#202a44]">
      <div className="container mx-auto py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-[#59B2F4]">
          NeoTrust {isLoggedIn && user?.name ? ` - ${user.name}` : ''}
        </Link>
        <ul className="flex space-x-6">
          <li>
            <Link href="/" className="text-white hover:text-blue-600 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-white hover:text-blue-600 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-white hover:text-blue-600 transition">
              Contact
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link 
                  href={`/${user?.role.toLowerCase()}dashboard`} 
                  className="text-white hover:text-blue-600 transition"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <button 
                  onClick={logout}
                  className="text-white hover:text-blue-600 transition"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/login" className="text-white hover:text-blue-600 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-white hover:text-blue-600 transition">
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
