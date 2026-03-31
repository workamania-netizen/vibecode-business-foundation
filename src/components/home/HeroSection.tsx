import businessConfig from "@/config/business";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const phoneHref = `tel:${businessConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="relative bg-light py-20 md:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight">
          {businessConfig.name}
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
          {businessConfig.tagline}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="accent" size="lg">
            Get a Free Quote
          </Button>
          <Button href={phoneHref} variant="primary" size="lg">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call {businessConfig.phone}
          </Button>
        </div>
        <p className="mt-8 text-sm text-gray-500">
          Serving {businessConfig.address.city}, {businessConfig.address.state} and the surrounding area
        </p>
      </div>
    </section>
  );
}
