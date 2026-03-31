import businessConfig from "@/config/business";
import Button from "@/components/ui/Button";

export default function AboutPreview() {
  return (
    <section className="py-16 md:py-24 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
            About {businessConfig.name}
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            {businessConfig.description}
          </p>
          <div className="mt-8">
            <Button href="/about" variant="primary">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
