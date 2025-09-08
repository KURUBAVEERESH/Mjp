import React from "react";
import { FiFacebook, FiTwitter, FiInstagram, FiGithub } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold">🌍 Eco Avatar</h2>
          <p className="mt-3 text-gray-200 text-sm">
            Encouraging sustainability through gamification. Small actions, big
            change.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/new" className="hover:text-yellow-300 transition">
                About
              </a>
            </li>
            <li>
              <a href="/dashboard" className="hover:text-yellow-300 transition">
                Dashboard
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-300 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-300 transition">
              <FiFacebook size={22} />
            </a>
            <a href="#" className="hover:text-yellow-300 transition">
              <FiTwitter size={22} />
            </a>
            <a href="#" className="hover:text-yellow-300 transition">
              <FiInstagram size={22} />
            </a>
            <a href="#" className="hover:text-yellow-300 transition">
              <FiGithub size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-green-800 text-gray-300 text-center py-4 text-sm">
        © {new Date().getFullYear()} Eco Avatar. All rights reserved.
      </div>
    </footer>
  );
}
