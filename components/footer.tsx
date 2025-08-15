import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">VM POLYMERS</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Precision in Polymers, Excellence in Quality. Leading the industry with innovative 
              polymer injection moulding solutions.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-gray-400">
                <Phone size={16} className="mr-2" />
                <span>+91 9047064877</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Mail size={16} className="mr-2" />
                <span>vmpolymers17@gmail.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin size={16} className="mr-2" />
                <span>Pattanam Pudhur, Coimbatore, India</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-gray-400 hover:text-blue-400 transition-colors">Products</Link></li>
              <li><Link href="/quality" className="text-gray-400 hover:text-blue-400 transition-colors">Quality</Link></li>
              <li><Link href="/team" className="text-gray-400 hover:text-blue-400 transition-colors">Team</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Injection Moulding</li>
              <li>Custom Polymer Solutions</li>
              <li>Quality Assurance</li>
              <li>Product Development</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} VM POLYMERS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
