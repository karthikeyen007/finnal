"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Target, Eye, Users, Award, CheckCircle, TrendingUp, Zap } from "lucide-react"

export default function HomePage() {
  const clients = [
    {
      name: "SURYA Batteries",
      logo: "/images/testimonials/surya.png",
      description: "Premium Battery Manufacturing Solutions",
      industry: "Energy Storage",
    },
    {
      name: "V-GUARD Industries",
      logo: "/images/testimonials/v-guard.png",
      description: "Leading Home Appliance Brand",
      industry: "Electronics",
    },
    {
      name: "SAYOK Battery Systems",
      logo: "/images/testimonials/sayok.png",
      description: "Advanced Energy Storage Solutions",
      industry: "Battery Tech",
    },
    {
      name: "Golden Energy Solutions",
      logo: "/images/testimonials/golden.png",
      description: "Premium Industrial Partners",
      industry: "Industrial",
    },
    {
      name: "Beamy Battery Technologies",
      logo: "/images/testimonials/beamy batteries.png",
      description: "Innovative Battery Technology",
      industry: "Innovation",
    },
  ]

  const features = [
    {
      icon: <Zap className="text-cyan-400" size={28} />,
      title: "Precision Engineering",
      description: "Advanced CAD/CAM technology",
      metric: "±0.01mm tolerance",
    },
    {
      icon: <Award className="text-cyan-400" size={28} />,
      title: "ISO Certified Quality",
      description: "International quality standards",
      metric: "99.8% quality score",
    },
    {
      icon: <TrendingUp className="text-cyan-400" size={28} />,
      title: "Industry Leadership",
      description: "15+ years of expertise",
      metric: "100+ satisfied clients",
    },
  ]

  return (
    <div className="animate-fade-in overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 pt-16 md:pt-20">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920&text=Industrial+Background')] bg-cover bg-center opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-cyan-950/10 to-slate-950/80"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="relative z-10 text-center max-w-6xl mx-auto container-padding">
          {/* Company Name with Enhanced Animation */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-responsive-5xl font-bold animate-bounce-in">
              <span className="gradient-text glow-cyan text-emphasis">VM POLYMERS</span>
            </h1>
          </div>
          {/* Tagline */}
          <p
            className="text-responsive-2xl text-cyan-300 mb-8 md:mb-10 animate-slide-up font-light"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="text-emphasis">Precision in Polymers</span>, Excellence in Quality
          </p>
          {/* VM Polymers Logo - Single Centered Logo */}
          <div className="mb-10 md:mb-12 animate-scale-in flex justify-center" style={{ animationDelay: "0.3s" }}>
            <div className="relative group">
              {/* Enhanced glowing backdrop */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-orange-500/15 to-cyan-500/20 rounded-full blur-2xl animate-pulse scale-125"></div>
              
              {/* Single VM Polymers Logo from images folder */}
              <Image
                src="/images/newdjkadhal.jpg"
                alt="VM Polymers Official Logo"
                width={280}
                height={280}
                className="relative rounded-full glass-effect professional-shadow hover:scale-110 transition-all duration-700 group-hover:brightness-110 glow-cyan mx-auto"
              />
              
              {/* Enhanced logo border effect */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 group-hover:border-cyan-400/60 transition-all duration-500 shadow-lg shadow-cyan-500/20"></div>
            </div>
          </div>{" "}
          {/* Description with Enhanced Typography */}
          <p
            className="text-base md:text-lg text-gray-300 mb-10 md:mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            Leading the industry with{" "}
            <span className="text-emphasis">innovative polymer injection moulding solutions</span>, empowering
            industries worldwide with cutting-edge technology and unmatched precision.
          </p>
          {/* Enhanced Call-to-Action Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-6 justify-center animate-scale-in"
            style={{ animationDelay: "0.6s" }}
          >
            <Link
              href="/products"
              className="group relative overflow-hidden btn-primary professional-shadow glow-cyan inline-flex items-center justify-center text-base md:text-lg px-8 py-4 rounded-xl hover:scale-105 transition-all duration-500"
            >
              <span className="relative z-10">View Our Products</span>
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </Link>

            <Link
              href="/contact"
              className="group relative overflow-hidden glass-effect border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500 hover:text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all duration-500 hover:scale-105 inline-flex items-center justify-center text-base md:text-lg professional-shadow"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gradient-to-br from-gray-900/50 via-slate-900/50 to-gray-900/50">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-responsive-4xl font-bold mb-4">
              Why Choose <span className="gradient-text glow-cyan">VM Polymers</span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Delivering excellence through advanced technology, precision engineering, and unwavering commitment to
              quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-effect professional-shadow glow-cyan p-6 md:p-8 rounded-2xl hover:scale-105 transition-all duration-500 text-center group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-cyan-500/20 p-4 rounded-full w-fit mx-auto mb-6 group-hover:bg-cyan-500/30 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-cyan-300 mb-3 group-hover:text-cyan-200 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {feature.description}
                </p>
                <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-4 py-2 rounded-lg border border-cyan-500/20">
                  <span className="text-cyan-300 font-semibold text-sm">{feature.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="section-padding bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="glass-effect professional-shadow glow-cyan p-6 md:p-8 rounded-2xl hover:scale-105 transition-all duration-500 animate-slide-in-left group">
              <div className="flex items-center mb-6">
                <div className="bg-cyan-500/20 p-3 rounded-full mr-4 group-hover:bg-cyan-500/30 transition-colors duration-300">
                  <Eye className="text-cyan-400 glow-cyan" size={32} />
                </div>
                <h2 className="text-responsive-3xl font-bold text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300">
                  Our Vision
                </h2>
              </div>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed group-hover:text-gray-100 transition-colors duration-300">
                To be the{" "}
                <span className="text-emphasis">leader in innovative polymer injection moulding solutions</span>,
                empowering industries worldwide with precision-engineered products that set new standards for quality
                and performance.
              </p>
            </div>

            <div
              className="glass-effect professional-shadow glow-cyan p-6 md:p-8 rounded-2xl hover:scale-105 transition-all duration-500 animate-slide-in-right group"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-center mb-6">
                <div className="bg-cyan-500/20 p-3 rounded-full mr-4 group-hover:bg-cyan-500/30 transition-colors duration-300">
                  <Target className="text-cyan-400 glow-cyan" size={32} />
                </div>
                <h2 className="text-responsive-3xl font-bold text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300">
                  Our Mission
                </h2>
              </div>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed group-hover:text-gray-100 transition-colors duration-300">
                Delivering top-quality polymer products through{" "}
                <span className="text-emphasis">cutting-edge technology</span>, skilled craftsmanship, and unwavering
                commitment to customer satisfaction. We strive for excellence in every project we undertake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="section-padding bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12 md:mb-16 animate-slide-up">
            <h2 className="text-responsive-4xl font-bold mb-4">
              Trusted by <span className="gradient-text glow-cyan">Industry Leaders</span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              We're proud to partner with <span className="text-emphasis">leading companies</span> across various
              industries, delivering exceptional polymer solutions that meet their exacting standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 items-center">
            {clients.map((client, index) => (
              <div
                key={index}
                className="glass-effect professional-shadow glow-cyan p-6 md:p-8 rounded-2xl flex flex-col items-center justify-center min-h-[180px] hover:scale-105 transition-all duration-500 animate-scale-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Logo Container */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-cyan-500/10 rounded-xl blur-md group-hover:bg-cyan-500/20 transition-all duration-500"></div>
                  <img
                    src={client.logo || "/placeholder.svg"}
                    alt={client.name}
                    className="relative h-16 w-auto object-contain opacity-80 group-hover:opacity-100 transition-all duration-500 filter brightness-110 contrast-110 group-hover:scale-110"
                    onError={(e) => {
                      console.log("Client logo failed to load:", client.logo)
                      e.currentTarget.src = "/placeholder.svg?height=64&width=120&text=" + client.name.replace(" ", "+")
                    }}
                    onLoad={() => {
                      console.log("Client logo loaded successfully:", client.logo)
                    }}
                  />
                </div>

                {/* Client Info */}
                <div className="text-center">
                  <h3 className="text-sm md:text-base font-bold text-cyan-300 mb-2 group-hover:text-cyan-200 transition-colors duration-300">
                    {client.name}
                  </h3>
                  <p className="text-xs text-gray-400 mb-2 group-hover:text-gray-300 transition-colors duration-300">
                    {client.description}
                  </p>
                  <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                    <span className="text-cyan-300 text-xs font-medium">{client.industry}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up"
            style={{ animationDelay: "0.8s" }}
          >
            {[
              { number: "100+", label: "Happy Clients" },
              { number: "1000+", label: "Projects Delivered" },
              { number: "15+", label: "Years Experience" },
              { number: "99.8%", label: "Quality Score" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-cyan-300 mb-2 text-emphasis">{stat.number}</div>
                <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-cyan-950/20 via-slate-900/50 to-cyan-950/20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="max-w-4xl mx-auto text-center container-padding animate-slide-up relative z-10">
          <div className="glass-effect professional-shadow glow-cyan rounded-2xl p-8 md:p-12 hover:scale-105 transition-all duration-500 group">
            {/* Icon */}
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-6 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
              <Users className="text-cyan-400 glow-cyan" size={48} />
            </div>

            <h2 className="text-responsive-4xl font-bold mb-4 md:mb-6 group-hover:text-cyan-200 transition-colors duration-300">
              Ready to Start Your <span className="gradient-text glow-cyan">Business?</span>
            </h2>

            <p className="text-responsive-xl text-gray-200 mb-6 md:mb-8 leading-relaxed group-hover:text-gray-100 transition-colors duration-300">
              Let's discuss how our precision polymer solutions can meet your specific requirements and drive your
              business forward.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="group/btn relative overflow-hidden btn-primary professional-shadow glow-cyan inline-flex items-center justify-center text-base md:text-lg px-8 py-4 rounded-xl hover:scale-105 transition-all duration-500"
              >
                <span className="relative z-10">Contact Our Team</span>
                <Users className="ml-2 group-hover/btn:scale-110 transition-transform duration-300" size={24} />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300"></div>
              </Link>

              <Link
                href="/products"
                className="group/btn relative overflow-hidden glass-effect border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500 hover:text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all duration-500 hover:scale-105 inline-flex items-center justify-center text-base md:text-lg professional-shadow"
              >
                <span className="relative z-10">View Portfolio</span>
                <ArrowRight
                  className="ml-2 group-hover/btn:translate-x-1 transition-transform duration-300"
                  size={20}
                />
                <div className="absolute inset-0 bg-cyan-500 opacity-0 group-hover/btn:opacity-100 transition-all duration-300"></div>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-6 border-t border-cyan-500/20">
              <p className="text-gray-400 text-sm mb-4">Trusted by 100+ companies across India</p>
              <div className="flex justify-center items-center space-x-6 text-xs text-gray-500">
                <div className="flex items-center">
                  <CheckCircle size={16} className="text-green-400 mr-1" />
                  <span>ISO Certified</span>
                </div>
                <div className="flex items-center">
                  <Award size={16} className="text-cyan-400 mr-1" />
                  <span>15+ Years</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp size={16} className="text-blue-400 mr-1" />
                  <span>1000+ Projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
