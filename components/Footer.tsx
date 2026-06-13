"use client";
import React from 'react';
import { MapPin, Navigation, Phone, Mail, ExternalLink, Youtube, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';

const DESTINATION = 'Indian+Institute+of+Information+Technology+Pune,+Talegaon+Dabhade,+Maharashtra+410507';

function DirectionsButton() {
  const openDirections = (origin?: string) => {
    const base = 'https://www.google.com/maps/dir/?api=1';
    const dest = `&destination=${DESTINATION}&travelmode=driving`;
    const url = origin ? `${base}&origin=${origin}${dest}` : `${base}${dest}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleClick = () => {
    if (!navigator.geolocation) {
      openDirections();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => openDirections(`${coords.latitude},${coords.longitude}`),
      () => openDirections()
    );
  };

  return (
    <button
      onClick={handleClick}
      className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#F2C94C]/40 bg-[#F2C94C]/10 px-4 py-2 text-xs font-semibold text-[#F2C94C] transition-all hover:bg-[#F2C94C]/20 hover:border-[#F2C94C]/70"
    >
      <Navigation size={13} />
      Get Directions
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0c1e38] text-gray-100 border-t border-[#1a365d]">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Col 1 — Institute identity */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">IIIT Pune</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Indian Institute of Information Technology (IIIT) Pune — a Not-for-profit Public Private Partnership (N-PPP) institute established under the Ministry of Education, Government of India.
          </p>
          <div className="flex gap-3">
            {[
              { icon: Linkedin,  href: 'https://www.linkedin.com/school/iiitp/', label: 'LinkedIn'  },
              { icon: Twitter,   href: 'https://twitter.com/iiitp_pune',         label: 'Twitter'   },
              { icon: Facebook,  href: 'https://www.facebook.com/iiitp.ac.in',   label: 'Facebook'  },
              { icon: Youtube,   href: 'https://www.youtube.com/@iiitp',         label: 'YouTube'   },
              { icon: Instagram, href: 'https://www.instagram.com/iiitp_pune',   label: 'Instagram' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-[#F2C94C]/50 hover:bg-[#F2C94C]/10 hover:text-[#F2C94C]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Location */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <MapPin size={15} className="text-[#F2C94C]" />
            Location
          </h3>

          {/* Embedded map preview */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${DESTINATION}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-xl border border-white/10 hover:border-[#F2C94C]/40 transition-colors"
          >
            <iframe
              title="IIIT Pune location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.0!2d73.677!3d18.732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b5b3e2b2b2b3%3A0x3b2b2b2b2b2b2b2b!2sIIIT%20Pune!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="120"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </a>

          <address className="not-italic text-sm text-gray-300 leading-6">
            Indian Institute of Information Technology (IIIT) Pune<br />
            Talegaon Dabhade, Pune<br />
            Maharashtra — 410507
          </address>

          <DirectionsButton />
        </div>

        {/* Col 3 — Quick links */}
        <div>
          <h3 className="text-base font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {[
              { label: 'About the Institute', href: 'https://www.iiitp.ac.in/page/about-institute' },
              { label: 'Admissions', href: 'https://www.iiitp.ac.in/page/admission' },
              { label: 'Academic Programs', href: 'https://www.iiitp.ac.in/page/btech-cse-new' },
              { label: 'Research', href: 'https://www.iiitp.ac.in/page/research-consultancy4' },
              { label: 'Placements', href: 'https://placements.iiitp.ac.in/' },
              { label: 'NIRF', href: 'https://www.iiitp.ac.in/page/national-institutional-ranking-framework-nirf' },
            ].map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#F2C94C] transition-colors"
                >
                  <ExternalLink size={11} className="opacity-50" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact */}
        <div>
          <h3 className="text-base font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <Mail size={14} className="mt-0.5 shrink-0 text-[#F2C94C]" />
              <a href="mailto:info@iiitp.ac.in" className="hover:text-[#F2C94C] transition-colors break-all">
                info@iiitp.ac.in
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={14} className="mt-0.5 shrink-0 text-[#F2C94C]" />
              <a href="tel:+912114660600" className="hover:text-[#F2C94C] transition-colors">
                +91 2114 660600
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#F2C94C]" />
              <span>Talegaon Dabhade, Pune — 410507</span>
            </li>
          </ul>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-gray-400 leading-5">
            <p className="font-semibold text-white text-xs mb-1">Office Hours</p>
            Mon – Fri: 9:00 AM – 5:30 PM<br />
            Sat: 9:00 AM – 1:00 PM<br />
            Sun & Holidays: Closed
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1e3050]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-2 sm:flex-row sm:justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Indian Institute of Information Technology (IIIT) Pune. All rights reserved.</p>
          <p>Ministry of Education, Government of India</p>
        </div>
      </div>
    </footer>
  );
}
