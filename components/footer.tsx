import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram } from "react-icons/fa";
import { MdLocationOn, MdEmail, MdPhone, MdPrint } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-[#2c3e50] text-white pt-10 pb-6 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Column 1: Company */}
        <div>
          <h4 className="uppercase font-bold mb-4">Company Name</h4>
          <p className="text-sm text-gray-300">
            Here you can use rows and columns to organize your footer content. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
        </div>

        {/* Column 2: Products */}
        <div>
          <h4 className="uppercase font-bold mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#">MDBootstrap</a></li>
            <li><a href="#">MDWordPress</a></li>
            <li><a href="#">BrandFlow</a></li>
            <li><a href="#">Bootstrap Angular</a></li>
          </ul>
        </div>

        {/* Column 3: Useful Links */}
        <div>
          <h4 className="uppercase font-bold mb-4">Useful Links</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#">Your Account</a></li>
            <li><a href="#">Become an Affiliate</a></li>
            <li><a href="#">Shipping Rates</a></li>
            <li><a href="#">Help</a></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="uppercase font-bold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <MdLocationOn className="text-lg" /> New York, NY 10012, US
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="text-lg" /> info@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-lg" /> + 01 234 567 88
            </li>
            <li className="flex items-center gap-2">
              <MdPrint className="text-lg" /> + 01 234 567 89
            </li>
          </ul>
        </div>
      </div>

      <hr className="my-6 border-gray-600" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Copyright: MDBootstrap.com</p>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-white"><FaFacebookF /></a>
          <a href="#" className="hover:text-white"><FaTwitter /></a>
          <a href="#" className="hover:text-white"><FaGoogle /></a>
          <a href="#" className="hover:text-white"><FaInstagram /></a>
        </div>
      </div>
    </footer>
  );
}
