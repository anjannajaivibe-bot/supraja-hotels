import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import SmartImage from "@/components/SmartImage";
import { hotels } from "@/data/hotels";

const siteUrl = "https://www.suprajahotels.com";

export const metadata: Metadata = {
  title: "Hotels in Hyderabad | Madhapur & Chandanagar",
  description:
    "Compare Supraja Hotels in Hyderabad. Stay in Madhapur near HITEC City or Chandanagar near Lingampally, BHEL and Miyapur. View rooms, amenities and contact each hotel directly.",
  alternates: { canonical: "/hotels" },
  openGraph: {
    title: "Hotels in Hyderabad | Supraja Hotels",
    description:
      "Compare three Supraja Hotels across Madhapur and Chandanagar and choose the location that best fits your Hyderabad visit.",
    url: "/hotels",
    siteName: "Supraja Hotels",
    images: [{ url: "/images/social/supraja-hotels-og.jpg", width: 1200, height: 630, alt: "Supraja Hotels in Hyderabad" }],
    locale: "en_IN",
    type: "website",
  },
};

const copy: Record<string, string> = {
  "supraja-cyber-view":
    "A hotel in Madhapur opposite Shilpakala Vedika, convenient for HITEC City Metro, Shilparamam, Mindspace, Kondapur and Gachibowli.",
  "supraja-residency":
    "A comfortable hotel in Chandanagar near Gangaram, with convenient access to Lingampally Railway Station, BHEL, Serilingampally, Nallagandla and Miyapur.",
  "supraja-lodge":
    "A budget hotel in Chandanagar for short stays, work trips and family visits near Lingampally Railway Station, Gangaram, BHEL and Miyapur.",
};

export default function HotelsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/hotels#collectionpage`,
    url: `${siteUrl}/hotels`,
    name: "Hotels in Hyderabad",
    description: "Compare Supraja Hotels in Madhapur and Chandanagar, Hyderabad.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: hotels.map((hotel, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: hotel.name,
        url: `${siteUrl}/hotels/${hotel.slug}`,
      })),
    },
  };

  return (
    <main className="bg-white pb-20 text-slate-900 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-[#f8f5ef] text-[#10263c]"><div className="container-custom grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#85652f]">Hotels in Hyderabad</p>
            <h1 className="mt-4 text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl font-serif text-balance">Find the Supraja Hotel Closest to Your Hyderabad Destination</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
              Choose a hotel in <strong>Madhapur near HITEC City</strong> or <strong>Chandanagar near Lingampally, BHEL and Miyapur</strong>. Compare real photos, amenities and nearby landmarks before contacting the hotel directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700">
              {["Real hotel photos", "Parking available", "Madhapur & Chandanagar", "Call & WhatsApp booking"].map((item) => (
                <span key={item} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#85652f]" />{item}</span>
              ))}
            </div>
          </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-[#e8e0d2]"><SmartImage src="/images/residency/room-1.webp" alt="Guest room at Hotel Supraja Residency in Chandanagar Hyderabad" fill isHero className="object-cover" sizes="(max-width: 1023px) 100vw, 50vw" /></div></div>
      </section>

      <section className="bg-[#f8f5ef] px-4 py-10 lg:py-16">
        <div className="container-custom">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#85652f]">Three Hyderabad Hotels</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-5xl font-serif text-balance">Compare by Location, Stay Style and Nearby Landmarks</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-600">
              The best choice depends on where you need to be. Cyber View is positioned for Madhapur and HITEC City visits, while Residency and Lodge serve Chandanagar and the Lingampally, BHEL and Miyapur side of Hyderabad.
            </p>
          </div>

          <div className="mt-10 space-y-9 lg:space-y-12">
            {hotels.map((hotel, index) => (
              <article key={hotel.slug} className="group grid items-center gap-6 border-b border-[#ded6c8] pb-9 lg:grid-cols-2 lg:gap-12">
                <Link href={`/hotels/${hotel.slug}`} className={`relative block aspect-[16/10] overflow-hidden rounded-sm ${index % 2 ? "lg:order-2" : ""}`}>
                  <SmartImage src={hotel.images.gallery[0] || hotel.images.hero} alt={`Guest room at ${hotel.name} in ${hotel.location}`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width:1023px) 100vw, 50vw" />
                  </Link><div className={`py-2 ${index % 2 ? "lg:order-1" : ""}`}>
                    <p className="flex items-center gap-2 text-sm"><MapPin size={16} />{hotel.location}</p>
                    <h3 className="mt-2 font-serif text-3xl text-[#10263c]">{hotel.name}</h3>
                  
                  <p className="text-sm font-bold text-blue-800">{hotel.seo.focusKeyword}</p>
                  <p className="mt-3 leading-7 text-slate-600">{copy[hotel.slug]}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {hotel.seo.targetLocations.slice(0, 3).map((x) => <span key={x} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{x}</span>)}
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <a href={`tel:+91${hotel.phone}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-bold"><Phone size={16} />Call</a>
                    <a href={`https://wa.me/91${hotel.whatsapp}?text=Hi%20I%20would%20like%20to%20check%20room%20availability%20at%20${encodeURIComponent(hotel.name)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-800 text-sm font-bold text-white"><MessageCircle size={16} />WhatsApp</a>
                  </div>
                  <Link href={`/hotels/${hotel.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline">View rooms, amenities & location <ArrowRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10 lg:py-16">
        <div className="container-custom rounded-md bg-[#10263c] p-8 text-white md:p-12">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-300">Need Help Choosing?</p>
              <h2 className="mt-3 text-3xl font-medium font-serif text-balance">Tell Us the Area You Are Visiting</h2>
              <p className="mt-3 max-w-2xl text-slate-300">Share your destination in Hyderabad and we will point you to the most suitable Supraja Hotel based on location.</p>
            </div>
            <a href="https://wa.me/919550776161?text=Hi%20I%20need%20help%20choosing%20a%20Supraja%20Hotel" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-green-800 px-7 text-sm font-bold text-white"><MessageCircle size={17} />Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white p-2 shadow-sm md:hidden">
        <a href="tel:+919550776161" className="inline-flex min-h-12 items-center justify-center gap-2 text-sm font-bold"><Phone size={18} />Call</a>
        <a href="https://wa.me/919550776161" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-green-800 text-sm font-bold text-white"><MessageCircle size={18} />WhatsApp</a>
      </div>
    </main>
  );
}
