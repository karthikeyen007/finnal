import Image from 'next/image'
import { Award, Users, Target } from 'lucide-react'

export default function TeamPage() {
  const ceo = {
    name: "MOHANA SUJATHA",
    position: "Chief Executive Officer",
    bio: "With over 7+ years of experience in polymer engineering and manufacturing, Sujatha leads VM Polymers with a vision for innovation and excellence. Her expertise in injection molding technology has driven the company's growth and reputation in the industry.",
    image: "/images/team/suja.png"
  }

  const cto = {
    name: "Mr Vijayakumar K",
    position: "Chief Technology Officer",
    bio: "Mr. Vijayakumar K brings over 25 years of extensive expertise in the battery manufacturing industry. With his distinguished career at Surya Batteries, he has mastered polymer component engineering for battery applications. He leads our R&D initiatives and drives innovation in precision injection molding processes, ensuring VM Polymers delivers industry-leading battery components that meet the highest quality standards.",
    image: "/images/team/vijay.png"
  }

  const qualityStaff = [
    {
      name: "Natraj",
      position: "Quality Assurance Manager",
      bio: "Natraj brings 15 years of experience in quality control and ISO certification processes. He ensures every product meets our stringent quality standards.",
      image: "/images/team/KADHAL.png"
    },
    {
      name: "Karthikeyan V",
      position: "Data Analyst",
      bio: "Karthikeyan has over 6 months of experience in Data Analysis, Machine Learning, and testing. He is dedicated to ensuring that all products meet our high standards for quality and performance.",
      image: "/images/team/Karthi.png"
    }
  ]

  return (
    <div className="min-h-screen section-padding pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h1 className="text-responsive-5xl font-bold mb-4 md:mb-6">
            Meet Our <span className="gradient-text">Team</span>
          </h1>
          <p className="text-responsive-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Our dedicated team of professionals brings decades of combined experience 
            in polymer engineering, quality assurance, and manufacturing excellence.
          </p>
        </div>

        {/* CEO Section */}
        <div className="mb-16 md:mb-20 animate-slide-up">
          <div className="bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700 card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
              <div className="lg:col-span-1 flex justify-center">
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-blue-500">
                  <Image
                    src={ceo.image || "/placeholder.svg"}
                    alt={ceo.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-2 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <Award className="text-blue-400 mr-3" size={28} />
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-blue-400">{ceo.name}</h2>
                    <p className="text-lg md:text-xl text-gray-300">{ceo.position}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">{ceo.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTO Section */}
        <div className="mb-16 md:mb-20 animate-slide-up" style={{animationDelay: '0.3s'}}>
          <div className="bg-gray-800/50 rounded-2xl p-6 md:p-8 border border-gray-700 card-hover">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
              <div className="lg:col-span-1 flex justify-center lg:order-2">
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-blue-500">
                  <Image
                    src={cto.image || "/placeholder.svg"}
                    alt={cto.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-2 text-center lg:text-left lg:order-1">
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <Award className="text-blue-400 mr-3" size={28} />
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-blue-400">{cto.name}</h2>
                    <p className="text-lg md:text-xl text-gray-300">{cto.position}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">{cto.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Staff Section */}
        <div className="animate-slide-up" style={{animationDelay: '0.5s'}}>
          <div className="text-center mb-8 md:mb-12">
            <div className="flex items-center justify-center mb-4">
              <Users className="text-blue-400 mr-3" size={32} />
              <h2 className="text-responsive-4xl font-bold text-blue-400">Quality Team</h2>
            </div>
            <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Our quality assurance team ensures every product meets the highest standards 
              of precision and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {qualityStaff.map((member, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 card-hover animate-scale-in"
                style={{animationDelay: `${0.7 + index * 0.1}s`}}
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6">
                  <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-blue-400 flex-shrink-0">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left flex-1">
                    <h3 className="text-lg md:text-xl font-bold mb-1 text-blue-400">{member.name}</h3>
                    <p className="text-gray-300 font-medium mb-2 md:mb-3 text-sm md:text-base">{member.position}</p>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Values */}
        <div className="mt-16 md:mt-20 animate-slide-up" style={{animationDelay: '0.8s'}}>
          <div className="bg-gradient-to-r from-blue-900/30 to-blue-800/30 rounded-2xl p-6 md:p-8 text-center">
            <div className="flex items-center justify-center mb-4 md:mb-6">
              <Target className="text-blue-400 mr-3" size={32} />
              <h2 className="text-responsive-3xl font-bold text-blue-400">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="animate-bounce-in" style={{animationDelay: '1s'}}>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Excellence</h3>
                <p className="text-gray-300 text-sm md:text-base">Striving for perfection in every product and process.</p>
              </div>
              <div className="animate-bounce-in" style={{animationDelay: '1.1s'}}>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Innovation</h3>
                <p className="text-gray-300 text-sm md:text-base">Embracing cutting-edge technology and creative solutions.</p>
              </div>
              <div className="animate-bounce-in" style={{animationDelay: '1.2s'}}>
                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Integrity</h3>
                <p className="text-gray-300 text-sm md:text-base">Building trust through transparency and reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
