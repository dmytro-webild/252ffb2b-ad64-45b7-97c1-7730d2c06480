"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { ShieldCheck, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQs",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="LA Roof Services"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      imagePosition="right"
      title="Roofing Done Right The First Time"
      description="Your roof is your property's first line of defense. Our experienced team provides professional roofing solutions designed to withstand California's climate while enhancing your property's value and appearance."
      kpis={[
        {
          value: "Free",
          label: "Roof Inspections",
        },
        {
          value: "Licensed",
          label: "Professionals",
        },
        {
          value: "Residential",
          label: "Commercial",
        },
      ]}
      enableKpiAnimation={false}
      buttons={[
        {
          text: "Get a Free Inspection",
          href: "#contact",
        },
        {
          text: "Request a Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-skyscrapers-japan-business-district_23-2148836784.jpg?_wi=1"
      imageAlt="Professional roofer inspecting a home roof during sunset"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
          alt: "Happy client John Doe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/waist-up-confident-businessman-office_329181-19349.jpg",
          alt: "Satisfied customer Jane Smith",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-handsome-middle-aged-business-leader_1262-4822.jpg",
          alt: "Homeowner Mike Johnson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-business-man-wearing-suit-looking-camera-smiling-broadly-with-happy-face-standing-white-background_141793-54115.jpg",
          alt: "Property manager Sarah Davis",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-bearded-builder-man-construction-uniform-safety-helmet-taking-selfie-happy-cheerful-smiling-broadly-standing-purple-background_141793-110865.jpg",
          alt: "Business partner Alex Brown",
        },
      ]}
      avatarText="Trusted by 1000+ satisfied clients"
      marqueeItems={[
        {
          type: "text",
          text: "Quality Workmanship",
        },
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: ShieldCheck,
        },
        {
          type: "text",
          text: "Free Inspections",
        },
        {
          type: "text-icon",
          text: "Customer Satisfaction",
          icon: Star,
        },
        {
          type: "text",
          text: "Durable Materials",
        },
      ]}
      marqueeSpeed={30}
      showMarqueeCard={true}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Why Homeowners Choose LA Roof Services"
      description={[
        "We believe every roofing project deserves attention to detail, clear communication, and superior craftsmanship.",
        "Our trained professionals use industry-leading techniques and premium materials.",
        "No hidden fees. No surprises. Just honest recommendations and fair pricing.",
        "We understand roofing issues can't wait. Our team responds quickly and professionally.",
        "We build roofing systems designed for durability, safety, and peace of mind.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "roof-repair",
          label: "Roof Repair",
          title: "Roof Repair",
          items: [
            "Leak detection",
            "Storm damage repair",
            "Flashing replacement",
            "Preventative maintenance",
          ],
        },
        {
          id: "roof-replacement",
          label: "Roof Replacement",
          title: "Roof Replacement",
          items: [
            "Complete system replacement",
            "High-quality materials",
            "Proven installation methods",
          ],
        },
        {
          id: "roof-inspections",
          label: "Roof Inspections",
          title: "Roof Inspections",
          items: [
            "Detailed assessments",
            "Identify issues early",
            "Prevent costly repairs",
          ],
        },
        {
          id: "commercial-roofing",
          label: "Commercial Roofing",
          title: "Commercial Roofing",
          items: [
            "Solutions for offices",
            "Retail properties",
            "Warehouses & multi-family",
          ],
        },
        {
          id: "emergency-roofing",
          label: "Emergency Roofing",
          title: "Emergency Roofing",
          items: [
            "Rapid response services",
            "Protect property from damage",
            "Urgent repairs",
          ],
        },
      ]}
      title="Our Services"
      description="Comprehensive roofing solutions tailored to your needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jerry Trump",
          date: "May 15, 2024",
          title: "Exceptional Professionalism",
          quote: "Mike explained everything in detail and was extremely patient throughout the process. We were very impressed with his professionalism and will definitely work with the company in the future.",
          tag: "Homeowner",
          avatarSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          avatarAlt: "Jerry Trump",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-skyscrapers-japan-business-district_23-2148836784.jpg?_wi=2",
          imageAlt: "male professional portrait happy",
        },
        {
          id: "2",
          name: "Daniel Dean",
          date: "April 28, 2024",
          title: "Responsive & Organized",
          quote: "As a concrete company, we've built a strong working relationship with their team. They are responsive, organized, and committed to getting projects completed efficiently and safely.",
          tag: "Business Partner",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-construction-worker_23-2148233742.jpg",
          avatarAlt: "Daniel Dean",
          imageSrc: "http://img.b2bpic.net/free-photo/magnifying-glass-loupe-wooden-table_93675-132178.jpg",
          imageAlt: "male professional portrait happy",
        },
        {
          id: "3",
          name: "Sarah Lee",
          date: "March 10, 2024",
          title: "Reliable & Trustworthy",
          quote: "LA Roof Services delivered on every promise. Our new roof looks fantastic, and the entire team was a pleasure to work with. Highly recommend for any roofing needs!",
          tag: "Homeowner",
          avatarSrc: "http://img.b2bpic.net/free-photo/amazing-laughing-redhead-young-lady-standing-cafe_171337-15271.jpg",
          avatarAlt: "Sarah Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-worker-with-helmet-working-roof_23-2149343663.jpg",
          imageAlt: "male professional portrait happy",
        },
        {
          id: "4",
          name: "Chris Martin",
          date: "February 22, 2024",
          title: "Quality Workmanship",
          quote: "From inspection to completion, the quality of work was outstanding. They took great care of our property and the roof is built to last. Thank you, LA Roof Services!",
          tag: "Property Manager",
          avatarSrc: "http://img.b2bpic.net/free-photo/handsome-modern-guy-feeling-confident-showing-ok-sign-winking-you-assure-everything-okay-stan_1258-174407.jpg",
          avatarAlt: "Chris Martin",
          imageSrc: "http://img.b2bpic.net/free-photo/boston-clock-tower-downtown_649448-5289.jpg",
          imageAlt: "male professional portrait happy",
        },
        {
          id: "5",
          name: "Emily Roberts",
          date: "January 5, 2024",
          title: "Great Communication",
          quote: "The team kept us informed every step of the way. No surprises, just clear communication and a beautifully finished roof. Professional and highly skilled!",
          tag: "Small Business Owner",
          avatarSrc: "http://img.b2bpic.net/free-photo/blond-woman-rooftop_53876-14531.jpg",
          avatarAlt: "Emily Roberts",
          imageSrc: "http://img.b2bpic.net/free-photo/rooftops-downpour_23-2151995225.jpg",
          imageAlt: "male professional portrait happy",
        },
      ]}
      title="What Our Clients Say"
      description="Hear directly from our satisfied customers about their experience with LA Roof Services."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "p1",
          value: "1",
          title: "Schedule Inspection",
          description: "Book a convenient appointment with our roofing specialists.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-engineer-architect-looking-clipboard_23-2148233774.jpg",
          imageAlt: "Roofing specialist scheduling inspection on tablet",
        },
        {
          id: "p2",
          value: "2",
          title: "Receive Detailed Assessment",
          description: "We thoroughly inspect your roof and explain all findings clearly.",
          imageSrc: "http://img.b2bpic.net/free-photo/staff-members-check-warehouse-inventory_482257-75387.jpg",
          imageAlt: "Roofer explaining detailed roof assessment to client",
        },
        {
          id: "p3",
          value: "3",
          title: "Get a Transparent Quote",
          description: "Receive a detailed proposal with no hidden costs.",
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-young-blonde-slavic-woman-holding-looking-documents-isolated-green-background_141793-88245.jpg",
          imageAlt: "Hand holding a transparent roofing quote document",
        },
        {
          id: "p4",
          value: "4",
          title: "Professional Installation",
          description: "Our team completes the project safely, efficiently, and with exceptional attention to detail.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-roof-front-view_23-2148748780.jpg",
          imageAlt: "Roofing crew installing new roof shingles",
        },
        {
          id: "p5",
          value: "5",
          title: "Final Quality Review",
          description: "We perform a comprehensive final inspection to ensure satisfaction.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-working-with-protection-helmet_23-2149343638.jpg",
          imageAlt: "Homeowner reviewing completed roof with specialist",
        },
      ]}
      title="Our Process"
      description="A simple, transparent process from start to finish for your peace of mind."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "How do I know if my roof needs repair?",
          content: "Common signs include leaks, missing shingles, water stains, sagging areas, and excessive roof age. We recommend a professional inspection if you notice any of these.",
        },
        {
          id: "faq2",
          title: "Do you offer free inspections?",
          content: "Yes, we provide complimentary roof evaluations and estimates to all potential clients in our service areas.",
        },
        {
          id: "faq3",
          title: "Are you insured?",
          content: "Absolutely. Our team operates with full insurance coverage and adheres to the highest professional safety standards on every project.",
        },
        {
          id: "faq4",
          title: "What roofing materials do you install?",
          content: "We work with a wide range of premium roofing materials, including asphalt shingles, tile, flat roofing systems, and more, to suit your specific needs and aesthetic.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common inquiries about our roofing services and process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="service-areas" data-section="service-areas">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Los Angeles",
        "Beverly Hills",
        "Pasadena",
        "Burbank",
        "Glendale",
        "Santa Monica",
        "Long Beach",
        "Orange County",
        "Ventura County",
      ]}
      title="Service Areas"
      description="Proudly serving homeowners and businesses across Los Angeles and surrounding Southern California communities."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Schedule Your Free Roof Inspection Today"
      description="Protect your investment with roofing solutions you can trust. Phone: (XXX) XXX-XXXX Email: info@laroofservices.com Business Hours: Monday – Friday: 8:00 AM – 6:00 PM, Saturday: 9:00 AM – 3:00 PM, Sunday: Closed"
      buttons={[
        {
          text: "Request a Free Quote",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/building-with-balconies-beautiful-pink-sunset-sk_181624-59238.jpg"
      imageAlt="Modern house roof at sunset"
      logoText="LA Roof Services"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Roof Repair",
              href: "#services",
            },
            {
              label: "Roof Replacement",
              href: "#services",
            },
            {
              label: "Inspections",
              href: "#services",
            },
            {
              label: "Commercial Roofing",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Process",
              href: "#process",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2026 LA Roof Services. All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
