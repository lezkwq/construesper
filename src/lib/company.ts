export const company = {
  name: "Construesper Prestadora de Serviços",
  phone: "(47) 98450-4024",
  internationalPhone: "5547984504024",
  rating: 5.0,
  reviewCount: 7,
  address: "Rua Argemiro Petry, 26, Morro do Meio, Joinville, SC",
  maps: "https://www.google.com/maps/search/?api=1&query=Rua+Argemiro+Petry+26+Morro+do+Meio+Joinville+SC",
};

export function whatsappUrl(service?: string) {
  const text = service
    ? `Olá! Gostaria de solicitar um orçamento para serviços de ${service}.`
    : "Olá, encontrei o site da Construesper e gostaria de solicitar um orçamento.";
  return `https://wa.me/${company.internationalPhone}?text=${encodeURIComponent(text)}`;
}