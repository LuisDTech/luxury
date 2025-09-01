import { motion } from 'framer-motion';
import { Sparkles, UtensilsCrossed, Waves, Dumbbell, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { services } from '@/data/hotelData';

const iconMap = {
  Sparkles,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  MapPin,
};

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Nuestros <span className="bg-gradient-luxury bg-clip-text text-transparent">Servicios</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experimenta servicios de clase mundial diseñados para superar todas tus expectativas. 
            Cada detalle está pensado para brindarte momentos excepcionales.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="glass-card border-glass-border h-full overflow-hidden group hover:shadow-hover transition-all duration-500">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Icon overlay */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center shadow-luxury">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-card border-glass-border p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Horarios de <span className="bg-gradient-luxury bg-clip-text text-transparent">Atención</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Spa & Wellness</h3>
              <p className="text-muted-foreground">Lunes a Domingo</p>
              <p className="text-foreground font-medium">8:00 AM - 10:00 PM</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Restaurante</h3>
              <p className="text-muted-foreground">Todos los días</p>
              <p className="text-foreground font-medium">6:00 AM - 11:00 PM</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Piscina</h3>
              <p className="text-muted-foreground">Lunes a Domingo</p>
              <p className="text-foreground font-medium">6:00 AM - 10:00 PM</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Gimnasio</h3>
              <p className="text-muted-foreground">24 horas</p>
              <p className="text-foreground font-medium">Acceso las 24h</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Conserjería</h3>
              <p className="text-muted-foreground">Lunes a Domingo</p>
              <p className="text-foreground font-medium">6:00 AM - 12:00 AM</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">Room Service</h3>
              <p className="text-muted-foreground">24 horas</p>
              <p className="text-foreground font-medium">Servicio continuo</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;