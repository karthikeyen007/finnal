'use client'

import Image from 'next/image'
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    {
      title: "Packing Shim 2MM & 1.5MM*148*162",
      description: "Precision-molded battery terminal components with superior conductivity and durability.",
      image: "/images/products/2MM.jpg"
    },
    {
      title: "Packing Shim 11MM & 20MM*148*212",
      description: "High-quality 11MM battery terminal components for automotive applications.",
      image: "/images/products/11MM.jpg"
    },
    {
      title: "Bottom Support 17*146*7.3MM",
      description: "Heavy-duty 17BB battery bar assemblies for industrial applications.",
      image: "/images/products/17BB.jpg"
    },
    {
      title: "Packing Shim 17MM & 31MM*148*162",
      description: "Robust 17MM terminal components with excellent conductivity.",
      image: "/images/products/17MM.jpg"
    },
    {
      title: "Top Support 17*151*7.3MM",
      description: "Premium 17TB battery terminal solutions for reliable connections.",
      image: "/images/products/17TB.jpg"
    },
    {
      title: "Top Support Split Type 18*170*8.0MM",
      description: "Heavy-duty 18TB terminals designed for harsh environments.",
      image: "/images/products/18TB.jpg"
    },
    {
      title: "Bottom Support 19*160*7.3MM",
      description: "High-performance 19BB battery bar components.",
      image: "/images/products/19BB.jpg"
    },
    {
      title: "Top Support 19*170*7.3MM",
      description: "Precision-engineered 19TB terminal assemblies.",
      image: "/images/products/19TB.jpg"
    },
    {
      title: "Packing Shim 17MM & 20MM*148*212",
      description: "Versatile 20MM polymer components for various applications.",
      image: "/images/products/20MM.jpg"
    },
    {
      title: "Packing Shim 21MM & 23MM*142x168",
      description: "Precision packing shims 162x142mm for industrial use.",
      image: "/images/products/21 162.jpg"
    },
    {
      title: "Packing Shim 21MM*166*250 (Jally & Fullcells)",
      description: "High-grade 21MM battery components with superior durability.",
      image: "/images/products/21MM.jpg"
    },
    {
      title: "Bottom Support 19*142*6.5MM & 6.2MM",
      description: "Eco-friendly green polymer components for sustainable solutions.",
      image: "/images/products/green pcs.jpg"
    }
  ]

  // Debug: Log all image paths
  console.log('Product images:', products.map(p => p.image))

  return (
    <div className="min-h-screen section-padding pt-24 md:pt-32 bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h1 className="text-responsive-5xl font-bold mb-4 md:mb-6">
            Our <span className="gradient-text glow-cyan">Products</span>
          </h1>
          <p className="text-responsive-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            Explore our diverse portfolio of precision-engineered polymer solutions, 
            showcasing our expertise across various industries and applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div 
              key={index} 
              className="glass-effect professional-shadow glow-cyan rounded-xl overflow-hidden hover:scale-105 transition-all duration-500 animate-slide-up group"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="relative h-48 md:h-56 overflow-hidden">
                {/* Test with regular img first */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
                  onError={(e) => {
                    console.log('Image failed to load:', product.image);
                    e.currentTarget.src = "/images/products/placeholder-product.jpg";
                  }}
                  onLoad={() => {
                    console.log('Image loaded successfully:', product.image);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-cyan-300 group-hover:text-cyan-200 transition-colors duration-500 glow-cyan">
                  {product.title}
                </h3>
                <p className="text-gray-200 text-sm md:text-base leading-relaxed group-hover:text-gray-100 transition-colors duration-500">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 md:mt-20 animate-slide-up" style={{animationDelay: '1.2s'}}>
          <div className="glass-effect professional-shadow glow-cyan rounded-2xl p-6 md:p-8 text-center hover:scale-105 transition-all duration-500">
            <h2 className="text-responsive-3xl font-bold mb-4">Need a <span className="gradient-text glow-cyan">Custom Solution?</span></h2>
            <p className="text-responsive-xl text-gray-200 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed">
              Our team can develop custom polymer products tailored to your specific requirements and applications.
            </p>
            <Link href="/contact" className="btn-primary professional-shadow glow-cyan inline-flex items-center justify-center text-base md:text-lg hover:scale-105 transition-all duration-500">
              Discuss Your Requirements
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
