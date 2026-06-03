import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#12264a] text-gray-100 border-t border-[#1a365d] py-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-4">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">IIIT</h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            IIIT is a leading institute for technology, research, and innovation, empowering students with world-class education and industry-ready skills.
          </p>
          <p className="text-sm text-gray-400">
            123 Innovation Avenue<br />
            Knowledge City, 560100<br />
            India
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Explore</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="#main" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#news" className="hover:text-white transition-colors">News</a></li>
            <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
            <li><a href="#contact-heading" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Programs</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">Computer Science</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Data Science</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Electronics</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Biotechnology</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <p className="text-sm text-gray-300 mb-4">
            Email: <a href="mailto:info@iiit.edu" className="hover:text-white transition-colors">info@iiit.edu</a>
          </p>
          <p className="text-sm text-gray-300 mb-4">
            Phone: <a href="tel:+911234567890" className="hover:text-white transition-colors">+91 12345 67890</a>
          </p>
          <div className="flex gap-3 text-gray-300">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-[#2d3f57] pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 md:flex-row md:justify-between text-sm text-gray-400">
          <p>© {new Date().getFullYear()} IIIT. All rights reserved.</p>
          <p>Created for modern education, research, and innovation.</p>
        </div>
      </div>
    </footer>
  );
}
