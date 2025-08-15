'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      const result = await response.json()
      
      if (result.success) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        // Handle validation errors or server errors
        const errorMsg = result.error || 'Unknown error occurred'
        const detailsMsg = result.details ? 
          (Array.isArray(result.details) ? result.details.join('\n') : result.details) : ''
        
        // Show detailed error in console for debugging
        console.error('Contact form error:', result)
        
        // Show user-friendly error message
        if (result.details && Array.isArray(result.details) && result.details.length > 0) {
          alert(`❌ ${errorMsg}\n\n📋 Details:\n${result.details.join('\n')}`)
        } else {
          alert(`❌ ${errorMsg}`)
        }
      }
    } catch (error) {
      console.error('Error sending email:', error)
      alert('Failed to send message. Please try again later or call us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen section-padding pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h1 className="text-responsive-5xl font-bold mb-4 md:mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-responsive-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Ready to discuss your polymer solution needs? Our team is here to help you 
            find the perfect solution for your specific requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="animate-slide-in-left">
            <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700 card-hover h-full">
              <h2 className="text-responsive-3xl font-bold text-blue-400 mb-6 md:mb-8">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start group">
                  <MapPin className="text-blue-400 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Factory Address</h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      Plot No. 3/230 I, As nagar extension pattanampudhur<br />
                      PattanamPudhur, Coimbatore - 0058<br />
                      Tamilnadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Phone className="text-blue-400 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Phone Numbers</h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      Main: <a href="tel:+919047064877" className="hover:text-blue-400 transition-colors">+91 9047064877</a><br />
                      Sales: <a href="tel:+919443364877" className="hover:text-blue-400 transition-colors">+91 9443364877</a><br />
                      Quality: <a href="tel:+918056395980" className="hover:text-blue-400 transition-colors">+918056395980</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Mail className="text-blue-400 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Email Addresses</h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      General: <a href="mailto:vmpolymersoffice@gmail.com" className="hover:text-blue-400 transition-colors">vmpolymersoffice@gmail.com</a><br />
                      Sales: <a href="mailto:vmpolymersoffice@gmail.com" className="hover:text-blue-400 transition-colors">sales@vmpolymersoffice@gmail.com</a><br />
                      Quality: <a href="mailto:quality@vmpolymersoffice@gmail.com" className="hover:text-blue-400 transition-colors">quality@vmpolymersoffice@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Clock className="text-blue-400 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" size={24} />
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold mb-2">Business Hours</h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-in-right" style={{animationDelay: '0.2s'}}>
            <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700 card-hover h-full">
              <h2 className="text-responsive-3xl font-bold text-blue-400 mb-6 md:mb-8">Send Us a Message</h2>
              
              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-center animate-bounce-in">
                  <CheckCircle className="text-green-400 mr-3" size={24} />
                  <div>
                    <p className="text-green-400 font-medium">Message sent successfully!</p>
                    <p className="text-green-300 text-sm mt-1">We'll get back to you within 24 hours at {formData.email || 'your email'}.</p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center text-base md:text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2" size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-12 md:mt-16 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700 card-hover">
            <h2 className="text-responsive-3xl font-bold text-blue-400 mb-6 md:mb-8 text-center">Find Our Factory</h2>
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=vm polymers&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              />
            </div>
            <p className="text-center text-gray-400 mt-4 text-sm md:text-base">
              Located in the heart of Coimbatore's industrial area, easily accessible by road and public transport.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 md:mt-16 animate-slide-up" style={{animationDelay: '0.6s'}}>
          <div className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 rounded-2xl p-6 md:p-8 text-center">
            <h2 className="text-responsive-3xl font-bold mb-4">Ready to Implement your plan?</h2>
            <p className="text-responsive-xl text-gray-300 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
              Our team of experts is ready to discuss your specific requirements and provide 
              tailored polymer solutions that meet your exact needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+919047064877" className="btn-primary inline-flex items-center justify-center">
                <Phone className="mr-2" size={20} />
                Call Now
              </a>
              <a href="mailto:vmpolymersoffice@gmail.com" className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center justify-center">
                <Mail className="mr-2" size={20} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
