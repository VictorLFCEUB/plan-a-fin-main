import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { 
  TrendingUp, 
  Users, 
  PieChart, 
  Target, 
  FileText, 
  Shield,
  ArrowRight,
  CheckCircle2,
  Search,
  Menu,
  X,
  ChevronDown,
  BarChart3,
  UserCheck,
  Briefcase,
  Star,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Landing = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Pesquisando:", searchQuery);
      // Implement search functionality here
    }
  };

  const aboutItems = [
    { name: "Nossa História", href: "#historia" },
    { name: "Equipe", href: "#equipe" },
    { name: "Missão e Valores", href: "#missao" }
  ];

  const serviceItems = [
    { name: "Consultoria Financeira", href: "/consulting" },
    { name: "Planejamento Tributário", href: "/tax-planning" },
    { name: "Gestão de Ativos", href: "/assets" },
    { name: "Abertura de Empresas", href: "/company-opening" }
  ];

  const customerItems = [
    { name: "Portal do Cliente", href: "/login" },
    { name: "Casos de Sucesso", href: "#casos" },
    { name: "Depoimentos", href: "#depoimentos" }
  ];

  const features = [
    {
      icon: TrendingUp,
      title: "Visão Financeira",
      description: "Acompanhamento em tempo real de receitas, despesas e lucros com gráficos interativos",
      link: "/feature/financial-overview"
    },
    {
      icon: Users,
      title: "Gestão de Clientes",
      description: "Acompanhe o crescimento, retenção e contratos de serviço dos clientes sem esforço",
      link: "/feature/client-management"
    },
    {
      icon: PieChart,
      title: "Controle de Ativos",
      description: "Monitore ativos da empresa e dos clientes com rastreamento de depreciação",
      link: "/feature/asset-control"
    },
    {
      icon: Target,
      title: "Planejamento Estratégico",
      description: "Módulos de planejamento anual e mensal com acompanhamento abrangente de metas",
      link: "/feature/strategic-planning"
    },
    {
      icon: FileText,
      title: "Planejamento Tributário",
      description: "Fique à frente das obrigações fiscais, prazos e oportunidades de otimização",
      link: "/feature/tax-planning"
    },
    {
      icon: Shield,
      title: "Seguro e Confiável",
      description: "Segurança de nível empresarial com proteção confiável de dados",
      link: "/feature/security"
    }
  ];

  const benefits = [
    { text: "Relatórios financeiros automatizados", icon: FileText },
    { text: "Sincronização de dados em tempo real", icon: TrendingUp },
    { text: "Dashboards personalizáveis", icon: BarChart3 },
    { text: "Colaboração multiusuário", icon: Users },
    { text: "Capacidades de exportação", icon: ArrowRight },
    { text: "Análises avançadas", icon: Target }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      role: "CEO, TechStart",
      content: "A JS transformou completamente nossa gestão financeira. Agora temos visibilidade total das nossas operações.",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Diretor Financeiro, InnovateCorp",
      content: "Plataforma excepcional! A facilidade de uso combinada com recursos poderosos faz toda a diferença.",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Contadora, Consultoria Plus",
      content: "Recomendo fortemente. O suporte é excelente e a plataforma atende todas as nossas necessidades.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="JS Auditoria Logo" className="w-12 h-12" />
              <h1 className="text-lg md:text-xl font-bold">
                <span className="text-primary">JS Auditoria</span>
                <p></p>
                <span className="text-secondary"> Contabilidade</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                Início
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                  Sobre <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-card border-border z-50">
                  {aboutItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <a href={item.href} className="cursor-pointer">
                        {item.name}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                  Serviços <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-card border-border z-50">
                  {serviceItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link to={item.href} className="cursor-pointer">
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                  Clientes <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-card border-border z-50">
                  {customerItems.map((item) => (
                    <DropdownMenuItem key={item.name} asChild>
                      <Link to={item.href} className="cursor-pointer">
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link to="#blog" className="text-foreground hover:text-primary transition-colors font-medium">
                Blog
              </Link>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Search Icon */}
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleSearch}
                className="hidden md:flex"
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* Client Portal */}
              <Link to="/login" className="hidden md:block">
                <Button variant="outline">
                  Portal do Cliente
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 animate-fade-in">
              <Link to="/" className="block text-foreground hover:text-primary transition-colors font-medium py-2">
                Início
              </Link>
              <div className="space-y-2">
                <p className="font-semibold text-sm text-muted-foreground">Sobre</p>
                {aboutItems.map((item) => (
                  <a key={item.name} href={item.href} className="block pl-4 text-foreground hover:text-primary transition-colors py-1">
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-sm text-muted-foreground">Serviços</p>
                {serviceItems.map((item) => (
                  <Link key={item.name} to={item.href} className="block pl-4 text-foreground hover:text-primary transition-colors py-1">
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-sm text-muted-foreground">Clientes</p>
                {customerItems.map((item) => (
                  <Link key={item.name} to={item.href} className="block pl-4 text-foreground hover:text-primary transition-colors py-1">
                    {item.name}
                  </Link>
                ))}
              </div>
              <Link to="#blog" className="block text-foreground hover:text-primary transition-colors font-medium py-2">
                Blog
              </Link>
              <form onSubmit={handleSearch} className="pt-2">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Pesquisar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="icon">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </form>
              <div className="space-y-2 pt-2">
                <Link to="/login" className="block">
                  <Button variant="outline" className="w-full">
                    Portal do Cliente
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Contabilidade Profissional
              <span className="block bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
                Simplificada
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Plataforma abrangente de gestão financeira projetada para empresas modernas. 
              Rastreie, analise e otimize suas operações contábeis em tempo real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link to="/dashboard">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground shadow-md">
                  Acessar Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Saiba Mais
              </Button>
            </div>
          </div>
          <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 backdrop-blur-sm border border-border">
              <div className="w-full h-full bg-card rounded-xl shadow-lg flex items-center justify-center">
                <BarChart3 className="w-48 h-48 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tudo Que Você Precisa
            </h2>
            <p className="text-muted-foreground text-lg">
              Recursos poderosos para otimizar seu fluxo de trabalho contábil
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card 
                  className="p-6 hover-scale bg-card border-border animate-fade-in h-full cursor-pointer transition-all hover:shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <feature.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Construído para Eficiência
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Nossa plataforma combina análises poderosas com design intuitivo, 
                tornando tarefas contábeis complexas simples e eficientes.
              </p>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    </div>
                    <span className="text-foreground text-lg font-medium flex-1">{benefit.text}</span>
                    <benefit.icon className="w-8 h-8 text-primary flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 backdrop-blur-sm border border-border">
                <div className="w-full h-full bg-card rounded-xl shadow-lg flex items-center justify-center">
                  <PieChart className="w-32 h-32 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container mx-auto px-4 py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-muted-foreground text-lg">
              Depoimentos de empresas que confiam na AccounTech
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="p-6 bg-card border-border animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Pronto para Transformar Sua Contabilidade?
          </h2>
          <p className="text-xl text-muted-foreground">
            Junte-se às empresas que confiam na JS Auditoria Contabilidade para sua gestão financeira
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="mt-4 bg-primary text-primary-foreground shadow-md">
              Comece Sua Jornada
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.svg" alt="JS Auditoria Logo" className="w-12 h-12" />
                <h3 className="text-lg font-bold">
                  <span className="text-primary">JS Auditoria</span>
                  <p></p>
                  <span className="text-secondary"> Contabilidade</span>
                </h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Transformando a gestão financeira de empresas modernas com tecnologia e inovação.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Serviços</h4>
              <ul className="space-y-2">
                {serviceItems.map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contato</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Mail className="w-4 h-4" />
                  <span>dominiumcontabilidade@hotmail.com</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Phone className="w-4 h-4" />
                  <span>+55 (61) 98151-7805</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Brasilia, Brasil</span>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-primary transition-colors flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-foreground hover:text-primary-foreground" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-primary transition-colors flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-foreground hover:text-primary-foreground" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-muted hover:bg-primary transition-colors flex items-center justify-center">
                  <Linkedin className="w-5 h-5 text-foreground hover:text-primary-foreground" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>© 2025 JS Auditoria Contabilidade. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
