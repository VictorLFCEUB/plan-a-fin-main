import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft, Lock, Eye, Server } from "lucide-react";

const Security = () => {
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
            <Shield className="w-16 h-16 text-primary mx-auto" />
            <h1 className="text-4xl font-bold text-foreground">Segurança e Confiabilidade</h1>
            <p className="text-xl text-muted-foreground">
              Seus dados protegidos com tecnologia de ponta
            </p>
          </div>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Recursos de Segurança</h2>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <Lock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Criptografia de Ponta a Ponta</h3>
                  <p className="text-muted-foreground">
                    Todos os dados são criptografados tanto em trânsito quanto em repouso, 
                    garantindo máxima proteção.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Eye className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Controle de Acesso</h3>
                  <p className="text-muted-foreground">
                    Sistema robusto de permissões e autenticação multifator para proteger 
                    informações sensíveis.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Server className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Infraestrutura Segura</h3>
                  <p className="text-muted-foreground">
                    Servidores em data centers certificados com backups automáticos e 
                    redundância total.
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
                <span>Conformidade com LGPD e normas internacionais</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Backups automáticos diários</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Monitoramento 24/7 de ameaças</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Auditoria completa de acessos e alterações</span>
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

export default Security;
