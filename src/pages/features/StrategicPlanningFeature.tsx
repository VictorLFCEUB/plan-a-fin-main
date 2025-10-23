import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Target, ArrowLeft, Calendar, CheckCircle, TrendingUp } from "lucide-react";

const StrategicPlanningFeature = () => {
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
            <Target className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Planejamento Estratégico</h1>
            <p className="text-xl text-muted-foreground">
              Defina metas e acompanhe o progresso da sua empresa
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos Principais</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Definição de Metas</h3>
                  <p className="text-muted-foreground">
                    Estabeleça objetivos claros e mensuráveis para sua empresa, com prazos 
                    e responsáveis definidos.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Calendar className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Planejamento Anual e Mensal</h3>
                  <p className="text-muted-foreground">
                    Crie planos estratégicos de longo prazo e desmembre em ações mensais 
                    para facilitar a execução.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Acompanhamento de KPIs</h3>
                  <p className="text-muted-foreground">
                    Monitore indicadores-chave de desempenho em tempo real e ajuste 
                    estratégias conforme necessário.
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
                <span>Visão clara dos objetivos de curto e longo prazo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Acompanhamento visual do progresso</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Alinhamento de equipe em torno de metas comuns</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Tomada de decisões baseada em dados</span>
              </li>
            </ul>
          </Card>

          <div className="text-center">
            <Link to="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-secondary via-accent to-secondary">
                Experimentar Agora
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicPlanningFeature;
