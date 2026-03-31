import businessConfig from "@/config/business";
import Card, { CardBody } from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import StarRating from "@/components/ui/StarRating";

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Customers Say"
          subtitle="Don't just take our word for it — hear from your neighbors."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {businessConfig.testimonials.map((t, i) => (
            <Card key={i}>
              <CardBody>
                <StarRating rating={t.rating} />
                <blockquote className="mt-4 text-gray-700 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">
                    {t.location} &middot; {t.service}
                  </p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
