import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Calendar, Users, MapPin, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { rooms } from '@/data/hotelData';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface ReservationData {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

const Payment = () => {
  const [reservationData, setReservationData] = useState<ReservationData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [reservationNumber, setReservationNumber] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const storedData = localStorage.getItem('reservation-data');
    if (storedData) {
      try {
        setReservationData(JSON.parse(storedData));
      } catch (error) {
        toast({
          title: 'Error',
          description: 'No se encontraron datos de reserva',
          variant: 'destructive',
        });
        navigate('/disponibilidad');
      }
    } else {
      navigate('/disponibilidad');
    }
  }, [navigate, toast]);

  const selectedRoom = reservationData ? rooms.find(room => room.id === reservationData.roomId) : null;

  const calculateNights = () => {
    if (!reservationData?.checkIn || !reservationData?.checkOut) return 0;
    const checkIn = new Date(reservationData.checkIn);
    const checkOut = new Date(reservationData.checkOut);
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    if (!selectedRoom) return 0;
    const nights = calculateNights();
    const roomTotal = selectedRoom.price * nights;
    const taxes = roomTotal * 0.15; // 15% taxes
    return roomTotal + taxes;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'Error',
        description: 'Debes iniciar sesión para continuar',
        variant: 'destructive',
      });
      return;
    }

    if (!cardNumber || !expiryDate || !cvv || !cardName) {
      toast({
        title: 'Error',
        description: 'Por favor completa todos los campos',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate reservation number
    const resNumber = 'HL' + Date.now().toString().slice(-6);
    setReservationNumber(resNumber);
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Clear reservation data
    localStorage.removeItem('reservation-data');
    
    toast({
      title: '¡Pago exitoso!',
      description: `Reserva confirmada: ${resNumber}`,
    });
  };

  if (!reservationData || !selectedRoom) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass-card border-glass-border text-center">
            <CardContent className="p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
              >
                <CheckCircle className="w-20 h-20 text-success mx-auto mb-6" />
              </motion.div>
              
              <h1 className="text-4xl font-bold mb-4">
                ¡Reserva <span className="bg-gradient-luxury bg-clip-text text-transparent">Confirmada!</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8">
                Tu pago se ha procesado exitosamente
              </p>
              
              <div className="bg-muted/30 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-lg mb-4">Detalles de tu Reserva</h3>
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Número de Reserva:</span>
                    <span className="font-mono font-bold">{reservationNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Habitación:</span>
                    <span className="font-medium">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Huésped:</span>
                    <span className="font-medium">{user?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="font-medium">{user?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Pagado:</span>
                    <span className="font-bold text-primary">${calculateTotal()}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-8">
                Recibirás un email de confirmación con todos los detalles de tu reserva.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/" className="flex-1">
                  <Button variant="luxury" className="w-full">
                    Volver al Inicio
                  </Button>
                </Link>
                <Link to="/disponibilidad" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Nueva Reserva
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <Link to="/disponibilidad">
            <Button variant="ghost" size="icon">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-luxury bg-clip-text text-transparent">Pago</span> Seguro
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="glass-card border-glass-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard size={24} />
                  Información de Pago
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="cardName">Nombre en la tarjeta</Label>
                    <Input
                      id="cardName"
                      placeholder="Nombre completo"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Número de tarjeta</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim())}
                      maxLength={19}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Fecha de vencimiento</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/AA"
                        value={expiryDate}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '');
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + '/' + value.slice(2, 4);
                          }
                          setExpiryDate(value);
                        }}
                        maxLength={5}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        maxLength={3}
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="luxury"
                    className="w-full"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <LoadingSpinner size="sm" />
                        <span className="ml-2">Procesando pago...</span>
                      </>
                    ) : (
                      `Pagar $${calculateTotal()}`
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Reservation Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="glass-card border-glass-border">
              <CardHeader>
                <CardTitle>Resumen de Reserva</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Room Info */}
                <div className="flex gap-4">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{selectedRoom.name}</h3>
                    <p className="text-muted-foreground text-sm">{selectedRoom.description.slice(0, 80)}...</p>
                    <Badge variant="outline" className="mt-2">
                      ${selectedRoom.price}/noche
                    </Badge>
                  </div>
                </div>

                <Separator />

                {/* Reservation Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Check-in: {new Date(reservationData.checkIn).toLocaleDateString()}</p>
                      <p className="text-muted-foreground text-sm">15:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Check-out: {new Date(reservationData.checkOut).toLocaleDateString()}</p>
                      <p className="text-muted-foreground text-sm">12:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-muted-foreground" />
                    <p className="font-medium">{reservationData.guests} huésped{reservationData.guests > 1 ? 'es' : ''}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <p className="font-medium">{calculateNights()} noche{calculateNights() > 1 ? 's' : ''}</p>
                  </div>
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Habitación ({calculateNights()} noche{calculateNights() > 1 ? 's' : ''})</span>
                    <span>${selectedRoom.price * calculateNights()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Impuestos y tasas</span>
                    <span>${Math.round(selectedRoom.price * calculateNights() * 0.15)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${calculateTotal()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;