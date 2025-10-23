import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Users, ArrowLeft, UserCheck, UserPlus, Award } from "lucide-react";

const ClientManagement = () => {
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
            <Users className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Gestão de Clientes</h1>
            <p className="text-xl text-muted-foreground">
              Gerencie relacionamentos e maximize a satisfação dos clientes
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos Principais</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <UserPlus className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Cadastro Completo</h3>
                  <p className="text-muted-foreground">
                    Mantenha informações detalhadas de cada cliente, incluindo histórico de 
                    serviços, documentos e preferências de comunicação.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <UserCheck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Acompanhamento de Contratos</h3>
                  <p className="text-muted-foreground">
                    Monitore todos os contratos de serviço, renovações e vencimentos em um 
                    painel centralizado.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Análise de Retenção</h3>
                  <p className="text-muted-foreground">
                    Identifique padrões de retenção e churn, permitindo ações proativas para 
                    manter seus melhores clientes.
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
                <span>Histórico completo de interações com cada cliente</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Alertas automáticos para renovações e follow-ups</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Segmentação inteligente de clientes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Relatórios de satisfação e feedback</span>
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

export default ClientManagement;
