import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { PieChart, ArrowLeft, Package, TrendingDown, BarChart } from "lucide-react";

const AssetControl = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <PieChart className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Controle de Ativos</h1>
            <p className="text-xl text-muted-foreground">
              Gerencie e monitore todos os ativos da sua empresa
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos Principais</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <Package className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Inventário Completo</h3>
                  <p className="text-muted-foreground">
                    Cadastre e acompanhe todos os ativos da empresa e dos clientes, com 
                    informações detalhadas de cada item.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <TrendingDown className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Cálculo de Depreciação</h3>
                  <p className="text-muted-foreground">
                    Sistema automatizado de cálculo de depreciação seguindo as normas 
                    contábeis vigentes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <BarChart className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Relatórios Detalhados</h3>
                  <p className="text-muted-foreground">
                    Gere relatórios completos sobre o patrimônio, incluindo valor contábil, 
                    depreciação acumulada e vida útil.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10">
            <h2 className="text-2xl font-semibold text-foreground mb-4">Benefícios</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Controle total do patrimônio da empresa</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Cálculos precisos de depreciação</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Histórico completo de movimentações</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Alertas de manutenção e substituição</span>
              </li>
            </ul>
          </Card>

          <div className="text-center">
            <Link to="/dashboard">
              <Button size="lg" className="bg-primary text-primary-foreground shadow-md">
                Experimentar Agora
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetControl;
