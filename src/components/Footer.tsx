"use client";

import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">WealthVisory</h3>
            <p className="text-gray-400 text-sm sm:text-base">
              Wealthvisory is a modern financial consultancy leveraging AI and
              data analytics to deliver personalized solutions in investment
              planning, portfolio management, insurance, and tax strategy,
              helping you minimize risk, maximize growth, and achieve your
              financial goals.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5" />
                <a
                  href="tel:+919667293865"
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  +91 9667293865
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <a
                  href="mailto:contact@wealthvisory.in"
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  contact@wealthvisory.in
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <a
                  href="https://maps.app.goo.gl/EF7Gho6jwqWy7JhX6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:underline"
                >
                  Candor TechSpace, Gurugram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 text-xl sm:text-2xl">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/feed/?trk=public_profile_not-found-log-in_google-one-tap-submit"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm sm:text-base">
          <p>
            &copy; {new Date().getFullYear()} Wealthvisory. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
