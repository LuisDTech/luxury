import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, Wifi, Tv, Coffee, ShieldCheck, Wind, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { rooms } from '@/data/hotelData';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Availability = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const { user } = useAuth();
  const { toast } = useToast();

  const handleReservation = (roomId: string) => {
    if (!user) {
      toast({
        title: 'Inicia sesión requerido',
        description: 'Por favor inicia sesión para realizar una reserva',
        variant: 'destructive',
      });
      return;
    }

    // Store reservation data for payment page
    localStorage.setItem('reservation-data', JSON.stringify({
      roomId,
      checkIn,
      checkOut,
      guests,
      timestamp: Date.now()
    }));
  };

  const getAmenityIcon = (amenity: string) => {
    const iconMap: { [key: string]: React.ElementType } = {
      'Wi-Fi Gratis': Wifi,
      'TV 55"': Tv,
      'TV 65"': Tv,
      'TV 75"': Tv,
      'Minibar': Coffee,
      'Minibar Premium': Coffee,
      'Caja Fuerte': ShieldCheck,
      'Aire Acondicionado': Wind,
      'Balcón Privado': Crown,
      'Jacuzzi': Crown,
      'Servicio de Mayordomo': Crown,
    };
    
    const IconComponent = iconMap[amenity] || Coffee;
    return <IconComponent size={16} />;
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-luxury bg-clip-text text-transparent">Disponibilidad</span> de Habitaciones
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre nuestras elegantes habitaciones y suites, cada una diseñada 
            para ofrecerte el máximo confort y lujo durante tu estadía.
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass-card border-glass-border mb-12">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Buscar Disponibilidad</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkin">Fecha de entrada</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="pl-10"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="checkout">Fecha de salida</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="checkout"
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="pl-10"
                      min={checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="guests">Huéspedes</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="10"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="flex items-end">
                  <Button variant="luxury" className="w-full">
                    Buscar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rooms Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="glass-card border-glass-border overflow-hidden group hover:shadow-hover transition-all duration-500 h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge 
                      variant={room.available > 0 ? "default" : "secondary"}
                      className={`${room.available > 0 ? 'bg-success text-success-foreground' : 'bg-destructive text-destructive-foreground'}`}
                    >
                      {room.available > 0 ? `${room.available} disponibles` : 'No disponible'}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-black/50 text-white border-white/30">
                      Hasta {room.maxGuests} huéspedes
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {room.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {room.description}
                    </p>
                    
                    {/* Amenities */}
                    <div className="space-y-3 mb-6">
                      <h4 className="font-semibold text-sm uppercase tracking-wide text-primary">
                        Amenidades
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {room.amenities.map((amenity) => (
                          <div key={amenity} className="flex items-center gap-2 text-sm text-muted-foreground">
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Price and Booking */}
                  <div className="space-y-4 pt-4 border-t border-glass-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-3xl font-bold text-primary">${room.price}</span>
                        <span className="text-muted-foreground">/noche</span>
                      </div>
                    </div>
                    
                    {room.available > 0 ? (
                      <Link 
                        to="/pago"
                        onClick={() => handleReservation(room.id)}
                      >
                        <Button 
                          variant="luxury" 
                          className="w-full"
                          disabled={!checkIn || !checkOut}
                        >
                          Reservar Ahora
                        </Button>
                      </Link>
                    ) : (
                      <Button variant="secondary" className="w-full" disabled>
                        No Disponible
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Availability;