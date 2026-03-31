import businessConfig from "@/config/business";
import Button from "@/components/ui/Button";

export default function CTASection() {
  const phoneHref = `tel:${businessConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="bg-primary py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
          Ready to Get Started?
        </h2>
        <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
          Whether you need a repair, installation, or just have a question — we&apos;re here to
          help. Call us or fill out our contact form for a free estimate.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={phoneHref} variant="accent" size="lg">
            Call {businessConfig.phone}
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
            Contact Us Online
          </Button>
        </div>
      </div>
    </section>
  );
}
