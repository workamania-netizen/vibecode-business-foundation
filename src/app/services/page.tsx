import type { Metadata } from "next";
import Link from "next/link";
import businessConfig from "@/config/business";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import Card, { CardBody } from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Services",
  description: `Professional HVAC services from ${businessConfig.name} — heating repair, AC installation, maintenance, and more in ${businessConfig.address.city}, ${businessConfig.address.state}.`,
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Services", url: "/services" },
            ])
          ),
        }}
      />
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Services"
            subtitle={`${businessConfig.name} offers a full range of heating, cooling, and indoor air quality services for homes and businesses.`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessConfig.services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <Card hover className="h-full">
                  <CardBody className="flex flex-col h-full">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                      {service.name}
                    </h2>
                    <p className="mt-3 text-gray-600 leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                      Learn More
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
