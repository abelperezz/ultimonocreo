import { motion } from "framer-motion";
import { 
  Brain, 
  ChartLine, 
  Search, 
  PenTool, 
  Cog, 
  Users 
} from "lucide-react";

export default function CategoriesSection() {
  const categories = [
    { 
      icon: Brain, 
      name: "IA & Automatización", 
      count: "500+",
      color: "from-purple-500 to-blue-500",
      description: "Asistentes inteligentes"
    },
    { 
      icon: ChartLine, 
      name: "Ventas & CRM", 
      count: "400+",
      color: "from-green-500 to-blue-500",
      description: "Gestión de clientes"
    },
    { 
      icon: Search, 
      name: "Scraping & Datos", 
      count: "350+",
      color: "from-blue-500 to-purple-500",
      description: "Extracción automática"
    },
    { 
      icon: PenTool, 
      name: "Contenido & Marketing", 
      count: "300+",
      color: "from-orange-500 to-red-500",
      description: "Creación de contenido"
    },
    { 
      icon: Cog, 
      name: "Productividad", 
      count: "250+",
      color: "from-gray-500 to-blue-500",
      description: "Optimización de tareas"
    },
    { 
      icon: Users, 
      name: "Gestión de Equipos", 
      count: "200+",
      color: "from-indigo-500 to-purple-500",
      description: "Colaboración efectiva"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              +2000 Automatizaciones Organizadas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Workflows profesionales categorizados para cada necesidad de tu negocio
            </p>
          </motion.div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)" 
                }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <span className={`text-sm font-bold px-3 py-1 rounded-full bg-gradient-to-r ${category.color} text-white`}>
                      {category.count}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {category.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 max-w-md mx-auto">
              <p className="text-gray-600 mb-2">Todo esto por solo</p>
              <p className="text-3xl font-black text-gray-900">€10</p>
              <p className="text-sm text-green-600 font-semibold">En lugar de €35.99</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}