"use client"
import { motion } from "framer-motion";

const partners = [
  {
    name: "Admatazz",
    logo: "bg-gradient-to-br from-blue-500 to-purple-600",
    website: "https://www.linkedin.com/company/admatazz/?originalSubdomain=in"
  },
  {
    name: "Curio Revelio",
    logo: "bg-gradient-to-br from-emerald-500 to-teal-600",
    website: "https://www.curiorevelio.com/"
  },
  {
    name: "OMLogic",
    logo: "bg-gradient-to-br from-orange-500 to-red-600",
    website: "https://omlogic.com"
  },
  {
    name: "Forest Films",
    logo: "bg-gradient-to-br from-green-600 to-emerald-700",
    website: "https://forestfilms.in"
  },
  {
    name: "Hypercode",
    logo: "bg-gradient-to-br from-purple-500 to-pink-600",
    website: "https://hypercode.tech"
  },
  {
    name: "Search Indicators",
    logo: "bg-gradient-to-br from-indigo-500 to-blue-600",
    website: "https://searchindicators.com"
  }
];

export default function OurPartners() {
  return (
    <section className="py-20 bg-white" id="partners">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
            Friends of Cleershot
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted collaborators who help us deliver exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-3xl p-8 shadow-lg border border-border-light hover:shadow-xl transition-shadow group cursor-pointer"
              onClick={() => window.open(partner.website, '_blank')}
            >
              <div className="text-center">
                <div className={`${partner.logo} w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <span className="text-2xl font-bold text-white">
                    {partner.name.charAt(0)}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-foreground-dark mb-2">
                  {partner.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Interested in partnering with us?
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              onClick={() => window.open('https://forms.gle/Efj3jiEX5Ah2Xse7A', '_blank')}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              Let's Collaborate
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}