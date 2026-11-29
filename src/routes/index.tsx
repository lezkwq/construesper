import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowUp, Menu, X, MapPin, Phone, MessageCircle, Building2, Layers3, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { company, whatsappUrl } from "@/lib/company";
import house from "@/assets/house.webp.asset.json";
import interior from "@/assets/interior.webp.asset.json";
import painting from "@/assets/painting.webp.asset.json";
import tiles from "@/assets/tiles.webp.asset.json";
import plumbing from "@/assets/plumbing.webp.asset.json";
import masonry from "@/assets/masonry.webp.asset.json";
import drywall from "@/assets/drywall.webp.asset.json";

const title = "Construesper | Reformas e Construção Civil em Joinville";
const description = "Serviços de reformas, pintura, hidráulica, pisos, porcelanatos e construção civil em Joinville e região. Entre em contato com a Construesper pelo WhatsApp.";
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "/" }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "GeneralContractor", name: company.name, telephone: "+5547984504024", address: { "@type": "PostalAddress", streetAddress: "Rua Argemiro Petry, 26, Morro do Meio", addressLocality: "Joinville", addressRegion: "SC", addressCountry: "BR" }, areaServed: "Joinville e região" }) }],
  }),
});

const navigation = [{ label: "Início", id: "inicio" }, { label: "Serviços", id: "servicos" }, { label: "Sobre", id: "sobre" }, { label: "Avaliações", id: "avaliacoes" }, { label: "Contato", id: "contato" }];
const services = [
  { name: "Reformas em geral", message: "reformas em geral", image: interior.url, alt: "Ambiente residencial contemporâneo reformado, imagem ilustrativa", description: "Novas possibilidades para transformar e melhorar o seu espaço." },
  { name: "Pintura", message: "pintura", image: painting.url, alt: "Paredes com pintura uniforme em ambiente residencial, imagem ilustrativa", description: "Cores e acabamentos que fazem a diferença em cada ambiente." },
  { name: "Pisos e porcelanatos", message: "pisos e porcelanatos", image: tiles.url, alt: "Instalação de porcelanato com niveladores, imagem ilustrativa", description: "Cuidado na colocação para valorizar cada detalhe do seu piso." },
  { name: "Hidráulica", message: "hidráulica", image: plumbing.url, alt: "Tubulação hidráulica residencial organizada, imagem ilustrativa", description: "Serviços hidráulicos para as necessidades da sua construção ou reforma." },
  { name: "Alvenaria e pedreiro", message: "alvenaria e serviços de pedreiro", image: masonry.url, alt: "Profissional executando parede de alvenaria, imagem ilustrativa", description: "Do construir ao reformar, atenção à execução da sua obra." },
  { name: "Drywall e elétrica", message: "drywall e elétrica", image: drywall.url, alt: "Instalação de drywall e pontos elétricos no teto, imagem ilustrativa", description: "Soluções para organizar, renovar e dar acabamento aos ambientes." },
];
const reviews = ["Super recomendo, ótimo atendimento, equipe de confiança, adorei todo o trabalho.", "Empresa com ótima qualidade nos serviços e com ótimos profissionais.", "Profissionalismo, qualidade e equipe de confiança."];
const questions = [
  { question: "Quais serviços a Construesper oferece?", answer: "A empresa atua com reformas em geral, pintura, serviços hidráulicos, colocação de pisos e porcelanatos, alvenaria, drywall e elétrica." },
  { question: "A Construesper atende em quais localidades?", answer: "A empresa está localizada em Joinville e divulga atendimento na cidade e região. Consulte a disponibilidade para sua localidade pelo WhatsApp." },
  { question: "Como solicitar um orçamento?", answer: "Entre em contato pelo WhatsApp, explique o serviço que precisa e envie, se possível, fotos ou informações sobre o local." },
  { question: "Como entrar em contato com a empresa?", answer: "Pelo WhatsApp, no número (47) 98450-4024." },
];

function QuoteButton({ children = "Solicitar orçamento", outline = false }: { children?: React.ReactNode; outline?: boolean }) {
  return <Button variant={outline ? "editorialOutline" : "editorial"} asChild><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight aria-hidden="true" /></a></Button>;
}
function RoundArrow() { return <span className="round-arrow" aria-hidden="true"><ArrowUpRight /></span>; }
function Stars() { return <span className="stars" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" />)}</span>; }
function Wordmark() { return <span className="wordmark"><strong>CONSTRUESPER<span className="text-primary">.</span></strong><small>Prestadora de Serviços</small></span>; }

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section-heading, .service-card, .about-grid, .review, .contact-grid").forEach(element => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="site-frame">
      <main>
        <section className="hero" id="inicio" aria-label="Construesper, reformas e acabamentos">
          <img className="hero-bg" src={house.url} alt="Residência brasileira contemporânea com concreto e vidro — imagem ilustrativa gerada por IA" fetchPriority="high" />
          <header className="header container">
            <a href="#inicio" aria-label="Construesper — início"><Wordmark /></a>
            <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
            <Button variant="glass" size="icon" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="menu-expandido" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
            {menuOpen && <nav id="menu-expandido" className="mobile-nav" aria-label="Menu expandido">{navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<QuoteButton /></nav>}
          </header>
          <div className="hero-layout container">
            <div className="hero-main reveal">
              <p className="eyebrow">Construção civil em Joinville e região</p>
              <h1><span>REFORMAS E</span><span className="title-line"><span className="title-arrow" aria-hidden="true"><ArrowRight /></span>ACABAMENTOS</span><span>COM QUALIDADE</span><span>E CONFIANÇA.</span></h1>
              <p className="hero-description">Serviços de construção civil, reformas e acabamentos em Joinville e região. Soluções para transformar e melhorar seu espaço.</p>
              <QuoteButton />
              <div className="hero-foot"><span className="graphic-mark" aria-hidden="true"><i /><i /><i /><i /></span><p>Construção, reformas<br />e acabamentos.</p></div>
            </div>
            <div className="hero-cards reveal">
              <a href="#servicos" className="feature-card"><img src={interior.url} alt="Sala residencial com acabamentos contemporâneos — imagem ilustrativa" /><div className="feature-card-content"><div><h3>Soluções para sua reforma</h3><p>Conheça nossos serviços</p></div><RoundArrow /></div></a>
              <div className="conversation-card"><Building2 size={21} strokeWidth={1.5} aria-hidden="true" /><h3>Sua obra começa com uma boa conversa.</h3><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><span>Fale conosco</span><ArrowUpRight size={20} aria-hidden="true" /></a></div>
            </div>
          </div>
          <span className="image-caption">Imagens ilustrativas · Geradas por IA</span>
        </section>

        <section className="stats container" aria-label="Reputação e região de atendimento"><div className="stat"><strong>5,0<span className="text-primary">★</span></strong><p>Nota no Google</p></div><div className="stat"><strong>7</strong><p>Avaliações no Google</p></div><div className="stat"><strong>JOINVILLE</strong><p>Atendimento na cidade e região</p></div></section>

        <section id="servicos" className="services section container">
          <div className="section-heading"><p className="eyebrow">O que fazemos</p><div><h2>SOLUÇÕES PARA DIFERENTES<br className="hidden md:block" /> ETAPAS DA SUA OBRA.</h2><p>Da reforma aos acabamentos, a Construesper oferece diferentes serviços de construção civil para atender às necessidades do seu espaço.</p></div></div>
          <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.name}><a href={whatsappUrl(service.message)} target="_blank" rel="noopener noreferrer" aria-label={`Solicitar orçamento: ${service.name}`}><div className="service-card-head"><div><span className="service-number">0{index + 1} / SERVIÇOS</span><h3>{service.name}</h3></div><RoundArrow /></div><div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /></div><p>{service.description}</p></a></article>)}</div>
          <p className="photo-note">Fotografias ilustrativas geradas por IA. Não representam obras realizadas pela Construesper.</p>
        </section>

        <section id="sobre" className="about section container">
          <div className="section-heading"><p className="eyebrow">Nossa atuação</p><h2>CADA DETALHE IMPORTA<br className="hidden md:block" /> NA HORA DE TRANSFORMAR<br className="hidden md:block" /> UM AMBIENTE.</h2></div>
          <div className="about-grid"><div className="about-image"><img src={house.url} alt="Arquitetura residencial contemporânea, imagem ilustrativa" loading="lazy" /><span className="about-image-label">ESPAÇOS QUE INSPIRAM · IMAGEM ILUSTRATIVA</span></div><div><p className="about-intro">A Construesper atua com serviços de construção civil, reformas e acabamentos em Joinville e região. Reunimos diferentes especialidades para atender às necessidades de quem deseja construir, reformar ou melhorar seu espaço.</p><div className="about-detail"><Layers3 aria-hidden="true" /><div className="about-detail-row"><div><h3>Diferentes soluções</h3><p>Serviços que atendem diferentes necessidades de reformas e construção civil.</p></div><a href="#servicos" aria-label="Conhecer os serviços"><RoundArrow /></a></div></div><div className="about-detail"><MessageCircle aria-hidden="true" /><div className="about-detail-row"><div><h3>Contato direto</h3><p>Entre em contato pelo WhatsApp e explique o que você precisa.</p></div><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contato direto pelo WhatsApp"><RoundArrow /></a></div></div></div></div>
        </section>

        <section id="avaliacoes" className="reviews section"><div className="container"><div className="section-heading"><p className="eyebrow">Confiança que se constrói</p><h2>A CONFIANÇA DOS CLIENTES<br className="hidden md:block" /> TAMBÉM FAZ PARTE<br className="hidden md:block" /> DO TRABALHO.</h2></div><div className="rating-line"><div className="rating-summary"><span className="display">5,0</span><div><Stars /><p>de 5,0 · 7 avaliações no Google</p></div></div><p>Qualidade reconhecida por quem confia.</p></div><div className="review-grid">{reviews.map(review => <article className="review" key={review}><Stars /><blockquote>“{review}”</blockquote><small>Avaliação no Google</small></article>)}</div></div></section>

        <section className="budget"><img className="cover-bg" src={interior.url} alt="Ambiente residencial reformado — imagem ilustrativa" loading="lazy" /><div className="container"><p className="eyebrow">Vamos dar o próximo passo</p><h2>TEM UMA REFORMA<br />EM MENTE?</h2><p>Entre em contato com a Construesper e converse sobre o serviço que você precisa.</p><QuoteButton>Solicitar orçamento pelo WhatsApp</QuoteButton></div><span className="image-caption">Imagem ilustrativa gerada por IA</span></section>

        <section className="faq section container" aria-labelledby="faq-title"><div><p className="eyebrow">Perguntas frequentes</p><h2 id="faq-title">ANTES DE COMEÇAR,<br />VAMOS ESCLARECER.</h2></div><Accordion type="single" collapsible>{questions.map((item, index) => <AccordionItem key={item.question} value={`faq-${index}`}><AccordionTrigger className="faq-trigger">{item.question}</AccordionTrigger><AccordionContent className="faq-answer">{item.answer}</AccordionContent></AccordionItem>)}</Accordion></section>

        <section id="contato" className="contact section container"><div className="section-heading"><p className="eyebrow">Estamos por perto</p><h2>VAMOS CONVERSAR<br />SOBRE SUA OBRA?</h2></div><div className="contact-grid"><div className="contact-info"><h3>{company.name}</h3><address><MapPin aria-hidden="true" /><a href={company.maps} target="_blank" rel="noopener noreferrer">Rua Argemiro Petry, 26, Morro do Meio<br />Joinville, Santa Catarina</a></address><a className="contact-phone display" href="tel:+5547984504024"><Phone aria-hidden="true" />{company.phone}</a><QuoteButton>Iniciar conversa no WhatsApp</QuoteButton></div><a className="location-block" href={company.maps} target="_blank" rel="noopener noreferrer" aria-label="Abrir endereço da Construesper no Google Maps"><MapPin strokeWidth={1} aria-hidden="true" /><div><h3>JOINVILLE, SC.</h3><p>Morro do Meio · Rua Argemiro Petry, 26</p></div><div className="location-link"><span>Abrir no Google Maps</span><RoundArrow /></div></a></div></section>
      </main>

      <footer className="footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><a href="#inicio" aria-label="Construesper — voltar ao início"><Wordmark /></a><p>Construção civil, reformas e acabamentos em Joinville e região.</p></div><div><h3>Explore</h3><ul>{navigation.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ul></div><div><h3>Serviços</h3><ul>{["Reformas em geral", "Pintura", "Hidráulica", "Pisos e porcelanatos", "Alvenaria", "Drywall", "Elétrica"].map(service => <li key={service}><a href={whatsappUrl(service.toLowerCase())} target="_blank" rel="noopener noreferrer">{service}</a></li>)}</ul></div><div className="footer-contact"><h3>Contato</h3><a href="tel:+5547984504024">{company.phone}</a><p>Joinville, Santa Catarina.</p><QuoteButton outline>Falar pelo WhatsApp</QuoteButton></div></div><div className="footer-bottom"><p>© 2026 Construesper. Todos os direitos reservados.</p><p>Desenvolvido com atenção aos detalhes.</p><Button variant="glass" size="icon" asChild><a href="#inicio" aria-label="Voltar ao topo" title="Voltar ao topo"><ArrowUp /></a></Button></div></div></footer>
      <div className="mobile-bar"><QuoteButton /></div>
    </div>
  );
}
