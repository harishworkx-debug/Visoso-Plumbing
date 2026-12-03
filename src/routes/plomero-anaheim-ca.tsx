import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, MapPin, PhoneCall, ShieldCheck, Wrench } from "lucide-react";
import heroImage from "@/assets/hero-main.jpg";
import { PageHero } from "@/components/blocks";
import { CallBtn, Eyebrow, FAQBlock, FinalCTA, Section, TrustBar } from "@/components/site";
import { BUSINESS } from "@/data/business";

export const Route = createFileRoute("/plomero-anaheim-ca")({
  head: () => ({
    meta: [
      { title: "Plomero en Anaheim, CA | Visoso Plumbing – Servicio 24/7 en Español" },
      {
        name: "description",
        content:
          "¿Busca plomeros en español cerca de mí en Anaheim, CA? Visoso Plumbing ofrece plomería de emergencia, limpieza de drenajes, reparación de calentador de agua y detección de fugas las 24 horas.",
      },
      { property: "og:title", content: "Plomero en Anaheim, CA | Visoso Plumbing – Servicio 24/7 en Español" },
      {
        property: "og:description",
        content:
          "Servicio de plomería en español e inglés en Anaheim y todo el Condado de Orange. Presupuestos claros por escrito y atención las 24 horas.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://www.visosoplomeriaeconomica.com/plomero-anaheim-ca/" },
    ],
  }),
  component: SpanishAnaheimPage,
});

const spanishFaqs = [
  {
    q: "¿Atienden emergencias de plomería las 24 horas en Anaheim?",
    a: "Sí. Nuestro equipo responde llamadas de plomería de emergencia en Anaheim y el Condado de Orange las 24 horas del día, los 7 días de la semana, incluyendo fines de semana y días festivos.",
  },
  {
    q: "¿Hablan español sus plomeros?",
    a: "Sí. Todos nuestros técnicos y personal de atención ofrecen servicio completo en español e inglés para que entienda claramente el diagnóstico y el presupuesto antes de iniciar cualquier trabajo.",
  },
  {
    q: "¿Ofrecen presupuestos claros antes de reparar?",
    a: "Sí. Explicamos la causa del problema y entregamos un presupuesto claro por escrito antes de comenzar la reparación aprobada.",
  },
  {
    q: "¿Qué servicios de plomería realizan en Anaheim?",
    a: "Realizamos limpieza de drenajes, reparación de calentador de agua, detección de fugas, inspección con cámara de drenaje, reparación de tuberías y plomería de emergencia.",
  },
];

function SpanishAnaheimPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicio en Español · Disponible 24/7"
        title="Plomero en Anaheim, CA"
        sub="Plomería residencial y de emergencia en español e inglés. Presupuestos claros por escrito, trabajo garantizado y atención rápida en Anaheim y el Condado de Orange."
        image={heroImage}
        imageAlt="Plomero profesional de Visoso Plumbing trabajando en Anaheim, CA"
        priority
      >
        <CallBtn label={`Llamar ahora: ${BUSINESS.phoneDisplay}`} />
      </PageHero>

      <Section className="!py-10">
        <TrustBar />
      </Section>

      <Section className="bg-surface">
        <div className="mx-auto max-w-4xl space-y-5 text-base leading-relaxed text-muted-foreground">
          <Eyebrow>Plomeros en Español Cerca de Mí</Eyebrow>
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
            Servicio de Plomería Confiable en Anaheim y el Condado de Orange
          </h2>
          <p>
            Cuando busca un <strong>plomero en Anaheim</strong> o <strong>plomeros en español cerca de mí</strong>,
            necesita un técnico que entienda su problema y le explique las opciones con claridad. En Visoso Plumbing
            atendemos a propietarios en Anaheim, Fullerton, Placentia, Santa Ana y ciudades cercanas con comunicación
            directa en español e inglés.
          </p>
          <p>
            Nuestro equipo está preparado para resolver desde una fuga de agua oculta hasta una{" "}
            <strong>plomería de emergencia en Anaheim</strong>, incluyendo <strong>limpieza de drenajes</strong> y{" "}
            <strong>reparación de calentador de agua</strong>. Antes de iniciar cualquier trabajo aprobado, le
            presentamos un presupuesto claro para evitar sorpresas.
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Nuestros Servicios</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Soluciones Completas de Plomería en Español
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: PhoneCall,
              title: "Plomería de Emergencia 24/7",
              desc: "Atención rápida para tuberías rotas, desbordamientos, fugas graves y fallas urgentes en Anaheim.",
              to: "/emergency-plumbing-anaheim-ca",
            },
            {
              icon: Wrench,
              title: "Limpieza de Drenajes",
              desc: "Destape profesional de lavabos, regaderas, inodoros y líneas principales con equipo especializado.",
              to: "/drain-cleaning-anaheim-ca",
            },
            {
              icon: ShieldCheck,
              title: "Reparación de Calentador de Agua",
              desc: "Diagnóstico, reparación e instalación de calentadores de agua de tanque y sin tanque (tankless).",
              to: "/water-heater-repair-anaheim-ca",
            },
            {
              icon: CheckCircle2,
              title: "Detección de Fugas y Losa",
              desc: "Localización precisa de fugas subterráneas y en losa de concreto sin daños innecesarios.",
              to: "/leak-detection-anaheim-ca",
            },
            {
              icon: MapPin,
              title: "Inspección con Cámara de Drenaje",
              desc: "Video inspección para identificar raíces, grietas u obstrucciones en su línea de drenaje.",
              to: "/camera-inspection-anaheim-ca",
            },
            {
              icon: Wrench,
              title: "Reparación de Drenaje y Tuberías",
              desc: "Reparación de líneas de alcantarillado, tuberías corroídas y válvulas principales.",
              to: "/sewer-line-repair-anaheim-ca",
            },
          ].map((item) => (
            <Link
              key={item.title}
              to="/$slug"
              params={{ slug: item.to.slice(1) }}
              className="rounded-2xl border border-border bg-card p-6 shadow-card transition-transform hover:-translate-y-1"
            >
              <item.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Preguntas Frecuentes</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Respuestas Claras Antes de Llamar
            </h2>
            <p className="mt-4 text-muted-foreground">
              Llámenos en cualquier momento. Nuestro equipo bilingüe le atenderá directamente para ayudarle a resolver
              su problema de plomería.
            </p>
          </div>
          <FAQBlock faqs={spanishFaqs} />
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
