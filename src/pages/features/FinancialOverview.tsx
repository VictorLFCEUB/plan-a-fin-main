import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { TrendingUp, ArrowLeft, BarChart3, DollarSign, TrendingDown } from "lucide-react";

const FinancialOverview = () => {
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
            <TrendingUp className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Visão Financeira</h1>
            <p className="text-xl text-muted-foreground">
              Acompanhamento completo em tempo real de suas finanças
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos Principais</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <BarChart3 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Gráficos Interativos</h3>
                  <p className="text-muted-foreground">
                    Visualize suas receitas, despesas e lucros com gráficos dinâmicos e intuitivos. 
                    Compare períodos, identifique tendências e tome decisões baseadas em dados.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Acompanhamento de Receitas</h3>
                  <p className="text-muted-foreground">
                    Monitore todas as fontes de receita em um único lugar. Categorize, filtre e 
                    analise suas entradas financeiras com precisão.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <TrendingDown className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Controle de Despesas</h3>
                  <p className="text-muted-foreground">
                    Registre e categorize todas as despesas da sua empresa. Identifique 
                    oportunidades de redução de custos e otimize seus gastos.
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
                <span>Visão 360° das suas finanças em tempo real</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Relatórios automáticos e personalizáveis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Alertas inteligentes sobre anomalias financeiras</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Integração com bancos e sistemas de pagamento</span>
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

export default FinancialOverview;
