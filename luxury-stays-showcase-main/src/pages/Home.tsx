import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import heroHotel from '@/assets/hero-hotel.jpg';

const Home = () => {
  const stats = [
    { icon: Star, label: '5 Estrellas', value: 'Clasificación' },
    { icon: MapPin, label: 'Ubicación', value: 'Centro de la Ciudad' },
    { icon: Users, label: 'Huéspedes', value: '1000+ Satisfechos' },
    { icon: Calendar, label: 'Años', value: '25+ de Experiencia' },
  ];

  const features = [
    {
      title: 'Lujo Excepcional',
      description: 'Experimenta el más alto nivel de confort y elegancia en cada detalle de nuestras instalaciones.'
    },
    {
      title: 'Servicio Personalizado',
      description: 'Nuestro equipo de profesionales está dedicado a hacer de tu estadía una experiencia inolvidable.'
    },
    {
      title: 'Ubicación Premium',
      description: 'Situado en el corazón de la ciudad, con acceso directo a los mejores restaurantes y atracciones.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroHotel})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Hotel <span className="bg-gradient-luxury bg-clip-text text-transparent">Luxury</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
              Donde el lujo se encuentra con la perfección. Una experiencia hospitalaria sin igual te espera.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/disponibilidad">
                <Button variant="luxury" size="xl" className="w-full sm:w-auto">
                  Reservar Ahora
                </Button>
              </Link>
              <Link to="/galeria">
                <Button variant="glass" size="xl" className="w-full sm:w-auto">
                  Explorar Galería
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-luxury rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Bienvenido a la <span className="bg-gradient-luxury bg-clip-text text-transparent">Excelencia</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              En Hotel Luxury, cada momento está diseñado para superar tus expectativas. 
              Desde nuestras habitaciones elegantemente decoradas hasta nuestro servicio excepcional, 
              ofrecemos una experiencia que redefine el lujo moderno.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card border-glass-border h-full hover:shadow-hover transition-all duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-secondary to-primary text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para una Experiencia Inolvidable?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Descubre nuestras habitaciones de lujo y reserva tu estadía perfecta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/disponibilidad">
              <Button variant="glass" size="xl" className="w-full sm:w-auto bg-white/20 text-white border-white/30 hover:bg-white/30">
                Ver Disponibilidad
              </Button>
            </Link>
            <Link to="/servicios">
              <Button variant="outline" size="xl" className="w-full sm:w-auto border-white/50 text-white hover:bg-white/10">
                Conocer Servicios
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;