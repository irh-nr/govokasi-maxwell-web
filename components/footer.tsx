import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">GOVOKASI</h3>
            <p className="opacity-80 text-sm leading-relaxed">
              Empowering young talents to start meaningful careers in corporate environments through expert mentorship.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-lg mb-4">About</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  About GOVOKASI
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  About Maxwell
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Our Mission
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm opacity-80">
              <div className="flex items-center gap-3">
                <Mail size={16} />
                <a href="mailto:hello@govokasi.com" className="hover:opacity-100 transition">
                  hello@govokasi.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} />
                <a href="tel:+1234567890" className="hover:opacity-100 transition">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5" />
                <span>New York City, USA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm opacity-75">© 2025 GOVOKASI x Maxwell. All rights reserved.</p>

          <div className="flex gap-6 mt-6 md:mt-0">
            <a href="#" className="opacity-75 hover:opacity-100 transition">
              LinkedIn
            </a>
            <a href="#" className="opacity-75 hover:opacity-100 transition">
              Twitter
            </a>
            <a href="#" className="opacity-75 hover:opacity-100 transition">
              Instagram
            </a>
            <a href="#" className="opacity-75 hover:opacity-100 transition">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
