import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import SmartImage from "@/components/SmartImage";
import AmenitiesSection from "@/components/AmenitiesSection";
import { hotels } from "@/data/hotels";

export const metadata: Metadata = {
  title: { absolute: "Hotels in Hyderabad | Madhapur & Chandanagar | Supraja Hotels" },
  description:
    "Looking for hotels in Hyderabad? Stay with Supraja Hotels in Madhapur near HITEC City or Chandanagar near Lingampally, BHEL and Miyapur. View rooms and book directly by Call or WhatsApp.",
  keywords: [
    "Hotels in Hyderabad",
    "Hotels in Madhapur",
    "Hotels near HITEC City",
    "Hotel in Chandanagar",
    "Hotel near Lingampally Railway Station",
    "Hotel near BHEL Hyderabad",
    "Budget hotel in Chandanagar",
    "Supraja Hotels",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hotels in Hyderabad | Supraja Hotels",
    description:
      "Comfortable hotels in Madhapur near HITEC City and Chandanagar near Lingampally, BHEL and Miyapur. View rooms and contact the hotel directly.",
    url: "/",
    siteName: "Supraja Hotels",
    images: [{ url: "/images/social/supraja-hotels-og.jpg", width: 1200, height: 630, alt: "Supraja Hotels in Hyderabad" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotels in Hyderabad | Supraja Hotels",
    description: "Hotels in Madhapur and Chandanagar with direct Call and WhatsApp booking.",
    images: ["/images/social/supraja-hotels-og.jpg"],
  },
};

const hotelDescriptions: Record<string, string> = {
  "supraja-cyber-view":
    "Hotel in Madhapur opposite Shilpakala Vedika, convenient for HITEC City Metro, Shilparamam, Mindspace, Kondapur and Gachibowli.",
  "supraja-residency":
    "Comfortable hotel in Chandanagar near Gangaram, with convenient access to Lingampally Railway Station, BHEL, Serilingampally and Miyapur.",
  "supraja-lodge":
    "Budget hotel in Chandanagar for short stays, work trips and family visits near Lingampally Railway Station, Gangaram, BHEL and Miyapur.",
};

export default function HomePage() {
  return (
    <main className="bg-white pb-20 text-slate-900 md:pb-0">
      <section className="bg-[#f8f5ef] text-[#10263c]">
        <div className="container-custom grid items-center gap-9 py-10 md:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#85652f]">Supraja Hotels · Hyderabad</p>
            <h1 className="mt-5 font-serif text-[2.65rem] leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem]">Hotels in Hyderabad, <span className="block italic text-[#85652f]">Close to Where You Need to Be</span></h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-700">Choose a comfortable stay in <strong>Madhapur near HITEC City</strong> or <strong>Chandanagar near Lingampally, BHEL and Miyapur</strong>. Explore real hotel photos, compare locations and contact your preferred property directly.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#choose-hotel" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#10263c] px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">Choose Your Hotel <ArrowRight size={17} /></Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#10263c] px-6 py-3 text-sm font-semibold hover:bg-white">Check Availability</Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#d8cdb9] pt-5 text-xs font-medium text-slate-700">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#85652f]" />Real hotel photos</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#85652f]" />Parking available</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={15} className="text-[#85652f]" />Call &amp; WhatsApp booking</span>
            </div>
          </div>
          <figure className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-[#e8e0d2] lg:aspect-[6/5]">
              <SmartImage src="/images/cyber-view/room-1.webp" alt="Guest room at Hotel Supraja Cyber View in Madhapur, Hyderabad" fill isHero sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
            </div>
            <figcaption className="flex items-center justify-between gap-3 border-b border-[#d8cdb9] py-3 text-xs text-slate-700"><span>Hotel Supraja Cyber View · Madhapur</span><Link href="/gallery" className="font-semibold text-[#10263c] hover:underline">View gallery <span aria-hidden="true">↗</span></Link></figcaption>
          </figure>
        </div>
      </section>

      <section id="choose-hotel" className="scroll-mt-24 bg-white py-12 lg:py-16">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-700">Choose Your Location</p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#10263c] md:text-5xl">Three Hotels Across Madhapur and Chandanagar</h2>
              <p className="mt-4 max-w-3xl leading-8 text-slate-600">
                Start with your destination. Stay in Madhapur for HITEC City, Shilparamam and nearby IT areas, or choose Chandanagar for Lingampally, BHEL, Serilingampally, Nallagandla and Miyapur.
              </p>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 self-start text-sm font-bold text-blue-800 hover:underline lg:self-auto"><Camera size={18} />Explore hotel photos</Link>
          </div>

          <div className="mt-10 space-y-9 lg:space-y-12">
            {hotels.map((hotel, index) => (
              <article key={hotel.slug} className="group grid items-center gap-6 border-b border-[#ded6c8] pb-9 lg:grid-cols-2 lg:gap-12 lg:pb-12">
                <Link href={`/hotels/${hotel.slug}`} className={`relative block aspect-[16/10] overflow-hidden rounded-sm bg-slate-100 ${index % 2 ? "lg:order-2" : ""}`}>
                  <SmartImage src={hotel.images.gallery[0] || hotel.images.hero} alt={`Guest room at ${hotel.name} in ${hotel.location}`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 1023px) 100vw, 50vw" />
                </Link>
                <div className={`flex min-w-0 flex-col py-2 ${index % 2 ? "lg:order-1" : ""}`}>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#85652f]"><MapPin size={15} />{hotel.location}</p>
                  <h3 className="mt-3 font-serif text-3xl text-[#10263c] sm:text-4xl"><Link href={`/hotels/${hotel.slug}`} className="hover:underline">{hotel.name}</Link></h3>
                  <p className="mt-3 text-sm font-semibold text-[#85652f]">{hotel.seo.focusKeyword}</p>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">{hotelDescriptions[hotel.slug] || hotel.shortDescription}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {hotel.seo.targetLocations.slice(0, 3).map((location) => <span key={location} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{location}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={`tel:+91${hotel.phone}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-6 text-sm font-bold text-slate-900 transition hover:border-blue-700 hover:text-blue-700"><Phone size={16} />Call</a>
                    <a href={`https://wa.me/91${hotel.whatsapp}?text=Hi%20I%20would%20like%20to%20check%20room%20availability%20at%20${encodeURIComponent(hotel.name)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-green-700 px-6 text-sm font-bold text-white transition hover:bg-green-700"><MessageCircle size={16} />WhatsApp</a>
                  </div>
                  <Link href={`/hotels/${hotel.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:underline">View rooms, amenities & location <ArrowRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5ef] py-9">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-900">Supraja Direct Advantage</p>
              <h2 className="mt-2 font-serif text-2xl text-[#10263c] md:text-3xl">Direct, Corporate, Long-Stay, Group and Day-Use Options</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-700">
                Tell us what kind of stay you need and check the current direct option for your dates and preferred Supraja Hotel.
              </p>
            </div>
            <Link href="/offers" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#10263c] px-7 text-sm font-bold text-white transition hover:bg-slate-800">
              Explore Direct Advantages <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <AmenitiesSection />

      <section className="bg-[#10263c] py-12 text-white lg:py-16" aria-labelledby="saket-home-title">
        <div className="container-custom grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
            <SmartImage src="/images/banquet-hall/banquet-hall-seating.webp" alt="Seating at Saket Banquet Hall in Hotel Supraja Residency, Chandanagar" fill className="object-cover" sizes="(max-width: 1023px) 100vw, 55vw" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e4c68c]">Events &amp; gatherings · Chandanagar</p>
            <h2 id="saket-home-title" className="mt-4 font-serif text-3xl sm:text-4xl">Saket Banquet Hall</h2>
            <p className="mt-4 leading-8 text-slate-200">Plan family celebrations, meetings and private gatherings at the third-floor event venue inside Hotel Supraja Residency. Guest rooms can be booked separately, subject to availability.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/saket-banquet-hall" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-[#10263c]">Explore the venue <ArrowRight size={16} /></Link>
              <a href="https://wa.me/919346316161?text=Hi%2C%20I%20would%20like%20to%20check%20Saket%20Banquet%20Hall%20availability." target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-green-700 px-5 text-sm font-semibold text-white"><MessageCircle size={16} />Check Date</a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="guest-reviews-heading" className="bg-[#f8f5ef] py-12 lg:py-14">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-700">Guest Reviews</p>
            <h2 id="guest-reviews-heading" className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">Read Guest Feedback on Google</h2>
            <p className="mt-4 leading-7 text-slate-600">Visit each hotel’s Google profile to read guest reviews before choosing your stay.</p>
          </div>
          <div className="mt-8 grid gap-0 divide-y divide-[#ded6c8] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {hotels.map((hotel) => (
              <article key={hotel.slug} className="flex flex-col items-start py-5 lg:px-6">
                <h3 className="text-xl font-semibold text-slate-950">{hotel.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{hotel.area}</p>
                <a href={hotel.googleBusinessUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${hotel.name} on Google (opens in a new tab)`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-blue-800 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800">View on Google <ExternalLink size={16} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-12">
        <div className="container-custom">
          <div className="border-y border-[#ded6c8] bg-white py-8 text-[#10263c]">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#85652f]">Ready to Stay?</p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Choose Your Hotel and Check Availability</h2>
                <p className="mt-4 max-w-2xl leading-8 text-slate-600">Pick the location that suits your visit, review the hotel details and contact the property directly for available rooms and current rates.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/hotels" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#10263c] px-7 py-3 text-sm font-semibold text-[#10263c]">Choose a Hotel <ArrowRight size={16} /></Link>
                <a href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#10263c] px-7 py-3 text-sm font-semibold text-white"><MessageCircle size={17} />Check Availability</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white p-2 shadow-[0_-8px_30px_rgba(15,23,42,0.14)] md:hidden">
        <a href="/#choose-hotel" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full text-sm font-bold text-slate-950"><Phone size={18} />Choose Hotel</a>
        <a href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-green-600 text-sm font-bold text-white"><MessageCircle size={18} />Check Availability</a>
      </div>
    </main>
  );
}
