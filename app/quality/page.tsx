'use client'

import Image from 'next/image'
import { Award, CheckCircle, Target, Microscope } from 'lucide-react'

export default function QualityPage() {
  const certifications = [
    "ISO 9001:2015 Quality Management",
    "ISO 14001:2015 Environmental Management", 
    "OHSAS 18001 Occupational Health & Safety",
    "RoHS Compliance Certification"
  ]

  const qualityFeatures = [
    {
      icon: <Microscope className="text-cyan-400 glow-cyan" size={32} />,
      title: "Precision Tolerances",
      description: "Maintaining tolerances as tight as ±0.01mm for critical components"
    },
    {
      icon: <Target className="text-cyan-400 glow-cyan" size={32} />,
      title: "Advanced Testing",
      description: "State-of-the-art testing equipment for dimensional and material analysis"
    },
    {
      icon: <CheckCircle className="text-cyan-400 glow-cyan" size={32} />,
      title: "Quality Control",
      description: "Multi-stage inspection process ensuring zero-defect delivery"
    },
    {
      icon: <Award className="text-cyan-400 glow-cyan" size={32} />,
      title: "Certified Processes",
      description: "All processes certified under international quality standards"
    }
  ]

  const qualityProcess = [
    "Incoming Material Inspection",
    "In-Process Quality Monitoring", 
    "Dimensional Verification",
    "Material Property Testing",
    "Final Product Inspection",
    "Packaging & Delivery Audit"
  ]

  // Quality showcase images using your actual product images
  const qualityShowcase = [
    {
      image: "/images/products/2MM.jpg",
      title: "Precision Packing Shims",
      description: "Ultra-precise 2MM components with tight tolerances"
    },
    {
      image: "/images/products/11MM.jpg", 
      title: "Battery Terminal Quality",
      description: "11MM terminals meeting automotive standards"
    },
    {
      image: "/images/products/17BB.jpg",
      title: "Industrial Grade Components",
      description: "17BB battery bars for heavy-duty applications"
    },
    {
      image: "/images/products/17MM.jpg",
      title: "Terminal Component Excellence", 
      description: "17MM components with superior conductivity"
    },
    {
      image: "/images/products/green pcs.jpg",
      title: "Eco-Friendly Solutions",
      description: "Sustainable green polymer components"
    },
    {
      image: "/images/products/whole.jpg",
      title: "Complete Assembly Quality",
      description: "Comprehensive quality control for all assemblies"
    }
  ]

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-6">
            Quality <span className="gradient-text glow-cyan">Excellence</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Our commitment to quality is unwavering. Every product undergoes rigorous testing 
            and inspection to ensure it meets the highest standards of precision and reliability.
          </p>
        </div>

        {/* Quality Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 animate-slide-up">
          {qualityFeatures.map((feature, index) => (
            <div 
              key={index}
              className="glass-effect professional-shadow glow-cyan p-6 rounded-xl hover:scale-105 transition-all duration-500 text-center"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-cyan-300 glow-cyan">{feature.title}</h3>
              <p className="text-gray-200">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Certifications & Process */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Certifications */}
          <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="glass-effect professional-shadow glow-cyan p-8 rounded-xl hover:scale-105 transition-all duration-500 h-full">
              <div className="flex items-center mb-6">
                <Award className="text-cyan-400 glow-cyan mr-4" size={32} />
                <h2 className="text-3xl font-bold text-cyan-300 glow-cyan">Certifications</h2>
              </div>
              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="text-green-400 glow-cyan mr-3 flex-shrink-0" size={20} />
                    <span className="text-gray-200">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quality Process */}
          <div className="animate-slide-up" style={{animationDelay: '0.4s'}}>
            <div className="glass-effect professional-shadow glow-cyan p-8 rounded-xl hover:scale-105 transition-all duration-500 h-full">
              <div className="flex items-center mb-6">
                <Target className="text-cyan-400 glow-cyan mr-4" size={32} />
                <h2 className="text-3xl font-bold text-cyan-300 glow-cyan">Quality Process</h2>
              </div>
              <ol className="space-y-4">
                {qualityProcess.map((step, index) => (
                  <li key={index} className="flex items-center">
                    <span className="bg-cyan-500 text-slate-900 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 glow-cyan">
                      {index + 1}
                    </span>
                    <span className="text-gray-200">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Product Images */}
        <div className="animate-slide-up" style={{animationDelay: '0.6s'}}>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              High-Resolution <span className="gradient-text glow-cyan">Product Gallery</span>
            </h2>
            <p className="text-gray-200 text-lg">
              Showcasing the precision and quality of our polymer products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityShowcase.map((item, index) => (
              <div key={index} className="glass-effect professional-shadow glow-cyan rounded-xl overflow-hidden hover:scale-105 transition-all duration-500 group">
                <div className="relative h-64">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
                    onError={(e) => {
                      console.log('Quality image failed to load:', item.image);
                      e.currentTarget.src = "/images/products/placeholder-product.jpg";
                    }}
                    onLoad={() => {
                      console.log('Quality image loaded successfully:', item.image);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-4 bg-gradient-to-br from-slate-900/80 to-gray-900/80 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-cyan-300 glow-cyan mb-2">{item.title}</h3>
                  <p className="text-gray-200 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Commitment */}
        <div className="mt-20 animate-slide-up" style={{animationDelay: '0.8s'}}>
          <div className="glass-effect professional-shadow glow-cyan rounded-2xl p-8 text-center hover:scale-105 transition-all duration-500">
            <h2 className="text-3xl font-bold mb-6">Our Quality <span className="gradient-text glow-cyan">Commitment</span></h2>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              At VM Polymers, quality isn't just a goal—it's our foundation. We invest in the latest 
              technology, maintain rigorous standards, and continuously improve our processes to deliver 
              products that exceed expectations. Our ISO certifications and zero-defect track record 
              speak to our unwavering commitment to excellence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
