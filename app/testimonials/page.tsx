'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote, Users, Award, Clock, CheckCircle, Building, Target, TrendingUp } from 'lucide-react'

export default function TestimonialsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Surya Batteries",
      company: "Surya Battery Manufacturing Ltd",
      position: "Quality Assurance Director",
      content: "We are highly impressed with VM Polymers' quality work and on-time delivery. Their mould design accuracy is excellent — truly worth a long-term partnership! The precision engineering and consistency in their manufacturing process has elevated our product standards significantly.",
      rating: 5,
      logo: "/images/testimonials/surya.png",
      projectType: "Battery Terminal Components & Precision Moulds",
      partnership: "8+ Years",
      location: "Salem, Tamil Nadu",
      industry: "Battery Manufacturing"
    },
    {
      name: "V-Guard Industries",
      company: "V-Guard Consumer Products Ltd",
      position: "Procurement Head",
      content: "Professional approach, quick response, and perfect finishing. They consistently maintain quality in every project — we are fully satisfied! VM Polymers has become an integral part of our supply chain ecosystem, delivering exceptional polymer solutions that exceed our expectations.",
      rating: 5,
      logo: "/images/testimonials/v-guard.png",
      projectType: "Battery Plastic Components and Assemblies",
      partnership: "3+ Years",
      location: "Hyderabad, Telangana",
      industry: "Battery Manufacturing"
    },
    {
      name: "Sayok Battery",
      company: "Sayok Battery Systems Pvt Ltd",
      position: "Technical Manager",
      content: "From the initial design to the final product, VM Polymers provided great support. A reliable and trustworthy supplier we can depend on. Their collaborative approach in product development and unwavering commitment to deadlines makes them our preferred manufacturing partner.",
      rating: 5,
      logo: "/images/testimonials/sayok.png",
      projectType: "Custom Battery Enclosures & Components",
      partnership: "3+ Years",
      location: "Palakkad, Kerala",
      industry: "Energy Storage Solutions"
    },
    {
      name: "Unique Energos Batteries",
      company: "Unique Energos Pvt Ltd",
      position: "Operations Director",
      content: "Innovative ideas, prompt service, and genuine commitment to quality. The work ethic of this team is truly commendable. VM Polymers doesn't just manufacture components; they provide comprehensive engineering solutions that drive innovation in our products.",
      rating: 5,
      logo: "/images/testimonials/unique.png",
      projectType: "Advanced Energy Storage Components",
      partnership: "1+ Years",
      location: "Yamuna Nagar, Haryana",
      industry: "Renewable Energy"
    },
    {
      name: "Golden Energy Batteries",
      company: "Golden Energy Solutions Ltd",
      position: "Chief Engineering Officer",
      content: "The attention to detail and precision in VM Polymers' work is remarkable. We look forward to working with them again in the future. Their ability to translate complex technical specifications into flawless production-ready components is unmatched in the industry.",
      rating: 5,
      logo: "/images/testimonials/golden.png",
      projectType: "Precision Battery Components & Assemblies",
      partnership: "2+ Years",
      location: "Perundhuari, Erode",
      industry: "Industrial Batteries"
    },
    {
      name: "Beamy Batteries",
      company: "Beamy Battery Technologies",
      position: "Supply Chain Director",
      content: "Working with VM Polymers has been smooth and efficient. Their team delivers exactly what they promise — high quality, on time, and with complete professionalism. The consistency in their service delivery has made them our preferred polymer solutions partner across all our manufacturing facilities.",
      rating: 5,
      logo: "/images/testimonials/beamy batteries.png",
      projectType: "Industrial Battery Solutions & Components",
      partnership: "2+ Years",
      location: "Namakkal, Tamil Nadu",
      industry: "Battery Technology"
    }
  ]

  const stats = [
    { number: "100+", label: "Happy Clients", icon: Users, description: "Trusted by leading companies across India" },
    { number: "1000+", label: "Products Delivered", icon: CheckCircle, description: "Successfully completed with 100% satisfaction" },
    { number: "99.8%", label: "Client Retention", icon: Award, description: "Long-term partnerships built on trust" },
    { number: "15+", label: "Years Experience", icon: Clock, description: "Decades of polymer manufacturing expertise" }
  ]

  const industries = [
    { name: "Battery Parts Manufacturing",  icon: Building },
    { name: "Polymer Components",  icon: Target },
    { name: "Molecular Parts",  icon: TrendingUp },
    { name: "Industrial Equipment", icon: Award }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 7000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen section-padding pt-24 md:pt-32 bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950">
      <div className="max-w-7xl mx-auto container-padding">
        
        {/* Hero Section */}
        <div className="text-center mb-16 md:mb-20 animate-fade-in">
          <h1 className="text-responsive-5xl font-bold mb-4 md:mb-6">
            Client <span className="gradient-text glow-cyan">Success Stories</span>
          </h1>
          <p className="text-responsive-xl text-gray-200 max-w-4xl mx-auto leading-relaxed mb-8">
            Discover why India's leading manufacturers trust VM Polymers for their critical polymer component needs. 
            Our commitment to precision, quality, and innovation has forged partnerships that span decades, 
            driving mutual growth and industry leadership across multiple sectors.
          </p>
          
          {/* Enhanced Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="glass-effect professional-shadow glow-cyan p-6 md:p-8 rounded-xl hover:scale-105 transition-all duration-500 animate-scale-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="bg-cyan-500/20 p-3 rounded-full w-fit mx-auto mb-4">
                  <stat.icon className="text-cyan-400" size={32} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-cyan-300 mb-2">{stat.number}</div>
                <div className="text-white font-semibold mb-2">{stat.label}</div>
                <div className="text-gray-200 text-sm leading-relaxed">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="relative max-w-6xl mx-auto mb-16 md:mb-20 animate-slide-up">
          <div className="glass-effect professional-shadow glow-cyan rounded-2xl p-6 md:p-12 hover:scale-105 transition-all duration-500">
            <div className="flex justify-center mb-6">
              <div className="bg-cyan-500/20 p-6 rounded-full">
                <Quote className="text-cyan-400" size={56} />
              </div>
            </div>
            
            <div className="text-center mb-8">
              {/* Client Logo */}
              <div className="flex justify-center mb-6">
                <div className="glass-effect p-4 rounded-xl professional-shadow">
                  <img
                    src={testimonials[currentIndex].logo}
                    alt={testimonials[currentIndex].name}
                    className="h-16 w-auto object-contain opacity-90"
                    onError={(e) => {
                      console.log('Testimonial logo failed to load:', testimonials[currentIndex].logo);
                      e.currentTarget.src = "/placeholder.svg?height=64&width=128&text=" + testimonials[currentIndex].name.replace(' ', '+');
                    }}
                  />
                </div>
              </div>

              {/* Rating Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current mx-1" size={28} />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-lg md:text-2xl text-gray-200 leading-relaxed mb-8 italic font-light max-w-4xl mx-auto">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Enhanced Client Info */}
              <div className="glass-effect rounded-xl p-8 max-w-3xl mx-auto professional-shadow">
                <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">
                  {testimonials[currentIndex].name}
                </h3>
                <p className="text-gray-300 text-lg md:text-xl mb-2">
                  {testimonials[currentIndex].position}
                </p>
                <p className="text-cyan-300 font-semibold text-lg mb-6">
                  {testimonials[currentIndex].company}
                </p>
                
                {/* Detailed Project Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-400 block">Project Type:</span>
                      <p className="text-white font-medium">{testimonials[currentIndex].projectType}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Partnership Duration:</span>
                      <p className="text-green-400 font-semibold">{testimonials[currentIndex].partnership}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-400 block">Location:</span>
                      <p className="text-white font-medium">{testimonials[currentIndex].location}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Industry:</span>
                      <p className="text-cyan-300 font-medium">{testimonials[currentIndex].industry}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Navigation Controls */}
            <div className="flex justify-center items-center space-x-6 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-4 rounded-full glass-effect professional-shadow glow-cyan hover:scale-110 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} className="text-cyan-400" />
              </button>
              
              {/* Enhanced Dots Indicator */}
              <div className="flex space-x-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-cyan-400 scale-125 glow-cyan' 
                        : 'bg-gray-600 hover:bg-gray-500 hover:scale-110'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="p-4 rounded-full glass-effect professional-shadow glow-cyan hover:scale-110 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} className="text-cyan-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Industry Presence Section */}
        <div className="mb-16 md:mb-20 animate-slide-up" style={{animationDelay: '0.2s'}}>
          <div className="text-center mb-12">
            <h2 className="text-responsive-4xl font-bold mb-4">
              Trusted Across <span className="gradient-text glow-cyan">Multiple Industries</span>
            </h2>
            <p className="text-gray-200 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Our expertise spans across diverse sectors, serving industry leaders with specialized polymer solutions 
              tailored to their unique requirements and challenging environments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {industries.map((industry, index) => (
              <div 
                key={index}
                className="glass-effect professional-shadow glow-cyan p-6 rounded-xl text-center hover:scale-105 transition-all duration-500"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="bg-cyan-500/20 p-4 rounded-full w-fit mx-auto mb-4">
                  <industry.icon className="text-cyan-400" size={32} />
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">{industry.name}</h3>
                <p className="text-2xl font-bold text-white mb-2">{industry.clients}+</p>
                <p className="text-gray-400 text-sm">Active Clients</p>
              </div>
            ))}
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-responsive-4xl font-bold mb-4">
              Complete <span className="gradient-text glow-cyan">Success Portfolio</span>
            </h2>
            <p className="text-gray-200 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Every partnership represents years of collaboration, trust-building, and mutual success. 
              These testimonials showcase the depth and breadth of our impact across India's manufacturing landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`glass-effect professional-shadow glow-cyan p-6 rounded-xl transition-all duration-300 hover:border-cyan-500/50 hover:scale-105 ${
                  index === currentIndex ? 'ring-2 ring-cyan-400 border-cyan-400' : ''
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {/* Client Logo */}
                <div className="flex justify-center mb-4">
                  <div className="glass-effect p-3 rounded-lg">
                    <img
                      src={testimonial.logo}
                      alt={testimonial.name}
                      className="h-12 w-auto object-contain opacity-80"
                      onError={(e) => {
                        console.log('Grid testimonial logo failed to load:', testimonial.logo);
                        e.currentTarget.src = "/placeholder.svg?height=48&width=96&text=" + testimonial.name.replace(' ', '+');
                      }}
                    />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={18} />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-200 mb-4 italic text-sm leading-relaxed">
                  "{testimonial.content.length > 120 ? testimonial.content.substring(0, 120) + '...' : testimonial.content}"
                </p>

                {/* Enhanced Client Info */}
                <div className="border-t border-gray-600 pt-4">
                  <h4 className="font-bold text-cyan-400 text-lg mb-1">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400 mb-1">{testimonial.position}</p>
                  <p className="text-sm text-cyan-300 font-medium mb-3">{testimonial.company}</p>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Industry:</span>
                      <span className="text-gray-300">{testimonial.industry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Partnership:</span>
                      <span className="text-green-400 font-semibold">{testimonial.partnership}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span className="text-gray-300">{testimonial.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-16 md:mt-20 animate-slide-up" style={{animationDelay: '0.6s'}}>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-responsive-4xl font-bold mb-4">
              Why Industry Leaders <span className="gradient-text glow-cyan">Partner With Us</span>
            </h2>
            <p className="text-gray-200 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Our success isn't measured just in products delivered, but in the lasting relationships we build 
              and the continuous value we provide to our partners' operations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
            {[
              {
                title: "Uncompromising Quality",
                description: "ISO 9001:2015 certified processes with zero-defect manufacturing standards and rigorous quality control at every stage",
                icon: Award,
                highlight: "99.8% Quality Score"
              },
              {
                title: "Precision Engineering",
                description: "State-of-the-art CAD/CAM systems and advanced tooling capabilities for complex, high-tolerance components",
                icon: Target,
                highlight: "±0.01mm Tolerance"
              },
              {
                title: "Reliable Delivery",
                description: "Advanced production planning and robust supply chain management ensuring consistent on-time delivery performance",
                icon: Clock,
                highlight: "98% On-Time Delivery"
              },
              {
                title: "Innovation Partnership",
                description: "Collaborative R&D approach helping clients develop next-generation products with cutting-edge polymer solutions",
                icon: TrendingUp,
                highlight: "50+ Custom Solutions"
              }
            ].map((feature, index) => (
              <div key={index} className="glass-effect professional-shadow glow-cyan p-6 rounded-xl text-center hover:scale-105 transition-all duration-500">
                <div className="bg-cyan-500/20 p-4 rounded-full w-fit mx-auto mb-4">
                  <feature.icon className="text-cyan-400" size={36} />
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-3">{feature.title}</h3>
                <p className="text-gray-200 text-sm leading-relaxed mb-4">{feature.description}</p>
                <div className="bg-cyan-500/10 px-3 py-2 rounded-lg">
                  <span className="text-cyan-300 font-semibold text-sm">{feature.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced CTA Section */}
        <div className="mt-16 md:mt-20 animate-slide-up" style={{animationDelay: '0.8s'}}>
          <div className="glass-effect professional-shadow glow-cyan rounded-2xl p-8 md:p-12 text-center hover:scale-105 transition-all duration-500">
            <div className="bg-cyan-500/20 p-6 rounded-full w-fit mx-auto mb-6">
              <Users className="text-cyan-400" size={48} />
            </div>
            <h2 className="text-responsive-4xl font-bold mb-4 md:mb-6">Ready to Join Our Success Network?</h2>
            <p className="text-responsive-xl text-gray-200 mb-6 md:mb-8 max-w-4xl mx-auto leading-relaxed">
              Experience the same level of precision, quality, and partnership that has made our clients industry leaders. 
              From initial concept to final production, we're committed to delivering polymer solutions that drive your business forward. 
              Let's discuss how VM Polymers can become your trusted manufacturing partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary professional-shadow glow-cyan inline-flex items-center justify-center text-lg px-8 py-4 hover:scale-105 transition-all duration-500">
                Start Your Partnership Journey
              </a>
              <a href="/products" className="btn-secondary professional-shadow inline-flex items-center justify-center text-lg px-8 py-4 hover:scale-105 transition-all duration-500">
                Explore Our Solutions
              </a>
            </div>
            <div className="mt-8 text-gray-400 text-sm">
              <p>Join 100+ companies who trust VM Polymers for their critical polymer component needs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
