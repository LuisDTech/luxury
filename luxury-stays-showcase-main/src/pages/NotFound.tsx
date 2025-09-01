import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 bg-gradient-to-br from-background to-muted/50">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <Card className="glass-card border-glass-border shadow-card">
          <CardContent className="p-8">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.4 }}
              className="text-8xl font-bold mb-6 bg-gradient-luxury bg-clip-text text-transparent"
            >
              404
            </motion.div>
            
            <h1 className="text-2xl font-bold mb-4">
              Página No Encontrada
            </h1>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Lo sentimos, la página que buscas no existe. 
              Puede que haya sido movida o eliminada.
            </p>
            
            <div className="space-y-4">
              <Link to="/">
                <Button variant="luxury" className="w-full">
                  <Home size={16} className="mr-2" />
                  Volver al Inicio
                </Button>
              </Link>
              
              <Link to="/disponibilidad">
                <Button variant="glass" className="w-full">
                  <Search size={16} className="mr-2" />
                  Ver Habitaciones
                </Button>
              </Link>
              
              <Button
                variant="ghost"
                onClick={() => window.history.back()}
                className="w-full"
              >
                <ArrowLeft size={16} className="mr-2" />
                Página Anterior
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default NotFound;
