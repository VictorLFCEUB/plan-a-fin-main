import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { FileText, ArrowLeft, Calendar, DollarSign, AlertCircle } from "lucide-react";

const TaxPlanningFeature = () => {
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
            <FileText className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Planejamento Tributário</h1>
            <p className="text-xl text-muted-foreground">
              Otimize sua carga tributária de forma legal e eficiente
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos Principais</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <Calendar className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Calendário Fiscal</h3>
                  <p className="text-muted-foreground">
                    Nunca perca um prazo com nosso calendário completo de obrigações 
                    fiscais e alertas automáticos.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Otimização Tributária</h3>
                  <p className="text-muted-foreground">
                    Identifique oportunidades de economia fiscal dentro da legalidade, 
                    com sugestões personalizadas.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Alertas de Conformidade</h3>
                  <p className="text-muted-foreground">
                    Mantenha-se em conformidade com todas as exigências fiscais através 
                    de notificações proativas.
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
                <span>Redução legal da carga tributária</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Prevenção de multas e penalidades</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Planejamento fiscal estratégico</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Relatórios completos para auditorias</span>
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

export default TaxPlanningFeature;
