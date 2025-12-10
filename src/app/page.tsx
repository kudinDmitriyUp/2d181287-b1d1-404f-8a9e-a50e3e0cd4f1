"use client"

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitLarge from '@/components/sections/hero/HeroSplitLarge';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactMedia from '@/components/sections/contact/ContactMedia';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Award, Cloud, Code, HeadphonesIcon, Lightbulb, Shield, Sparkles, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
      contentWidth="medium"
      sizing="mediumSizeExtraLargeSpacing"
      background="plain"
      cardStyle="noise-gradient"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="TechVision"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Team", id: "team" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Get Started", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitLarge
          title="Transform Your Business with Enterprise IT Solutions"
          description="Deliver innovative technology solutions that drive growth, enhance security, and optimize operations for enterprises worldwide."
          tag="Enterprise IT Services"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378480009-swc3janf.jpg"
          imageAlt="Modern tech office with team collaboration"
          buttons={[
            { text: "Explore Solutions", href: "services" },
            { text: "Schedule Consultation", href: "contact" }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwo
          title="Our Core Services"
          description="Comprehensive IT solutions designed to power your digital transformation journey"
          tag="Services"
          features={[
            {
              title: "Software Development",
              description: "Custom applications and platforms built with cutting-edge technologies to meet your unique business needs",
              icon: Code,
              button: { text: "Learn More", href: "contact" }
            },
            {
              title: "Cloud Infrastructure",
              description: "Scalable cloud solutions that reduce costs, improve performance, and ensure business continuity",
              icon: Cloud,
              button: { text: "Learn More", href: "contact" }
            },
            {
              title: "Cybersecurity",
              description: "Advanced security measures protecting your data and systems from evolving threats and vulnerabilities",
              icon: Shield,
              button: { text: "Learn More", href: "contact" }
            },
            {
              title: "IT Consulting",
              description: "Strategic guidance to optimize your technology infrastructure and achieve operational excellence",
              icon: Zap,
              button: { text: "Learn More", href: "contact" }
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About TechVision"
          description="With over 15 years of industry expertise, we partner with enterprises to deliver transformative technology solutions that drive measurable business impact."
          imagePosition="right"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378483916-l0g1yk6l.png"
          imageAlt="Diverse tech team collaborating on projects"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          bulletPoints={[
            {
              title: "Innovation First",
              description: "We stay ahead of technological trends to deliver cutting-edge solutions that give your business competitive advantage",
              icon: Lightbulb
            },
            {
              title: "Client Focused",
              description: "Your success is our success. We work closely with you to understand goals and deliver tailored solutions",
              icon: Users
            },
            {
              title: "Expert Team",
              description: "Our certified professionals bring deep expertise in enterprise architecture, development, and digital transformation",
              icon: Award
            },
            {
              title: "24/7 Support",
              description: "Round-the-clock support ensures your systems run smoothly and your business continues uninterrupted",
              icon: HeadphonesIcon
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet Our Expert Team"
          description="Industry leaders dedicated to delivering exceptional IT solutions and strategic guidance"
          members={[
            {
              id: "1",
              name: "Sarah Chen",
              role: "Chief Technology Officer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378484803-gtpo5gea.jpg",
              imageAlt: "Sarah Chen, CTO"
            },
            {
              id: "2",
              name: "Michael Rodriguez",
              role: "Lead Software Architect",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378485788-0bus1o2z.jpg",
              imageAlt: "Michael Rodriguez, Software Architect"
            },
            {
              id: "3",
              name: "Emily Watson",
              role: "Security Director",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378486343-usy8k2ry.jpg",
              imageAlt: "Emily Watson, Security Director"
            },
            {
              id: "4",
              name: "David Park",
              role: "Cloud Solutions Lead",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378486981-hycyo5vf.jpg",
              imageAlt: "David Park, Cloud Solutions Lead"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Our Clients Say"
          description="Trusted by leading enterprises worldwide to deliver transformational IT solutions"
          testimonials={[
            {
              id: "1",
              name: "Jennifer Adams",
              handle: "CEO, FinanceFlow",
              testimonial: "TechVision transformed our infrastructure. Their cloud migration saved us 40% in operational costs while improving performance significantly.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378487878-abv462ku.jpg",
              imageAlt: "Jennifer Adams"
            },
            {
              id: "2",
              name: "Marcus Thompson",
              handle: "CTO, DataStream Inc",
              testimonial: "The expertise and professionalism of TechVision's team exceeded expectations. Highly recommended for any enterprise transformation.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378488622-zalexzup.jpg",
              imageAlt: "Marcus Thompson"
            },
            {
              id: "3",
              name: "Lisa Zhang",
              handle: "Director of Operations, GlobalTech",
              testimonial: "Their cybersecurity implementation gave us complete peace of mind. The team was responsive and thorough throughout the process.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378489488-x8oly12y.jpg",
              imageAlt: "Lisa Zhang"
            },
            {
              id: "4",
              name: "Robert Martinez",
              handle: "VP Technology, RetailCorp",
              testimonial: "Working with TechVision was a game-changer. Their consulting helped us optimize our IT spending by 35% in the first year.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378490401-czs6n2me.jpg",
              imageAlt: "Robert Martinez"
            },
            {
              id: "5",
              name: "Angela Lee",
              handle: "CIO, HealthCare Systems",
              testimonial: "Outstanding support and deep technical knowledge. TechVision is our trusted partner for all enterprise IT needs.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378490998-ymclglrd.jpg",
              imageAlt: "Angela Lee"
            },
            {
              id: "6",
              name: "Thomas Brown",
              handle: "Founder, TechStartup",
              testimonial: "From initial consultation to final implementation, TechVision demonstrated exceptional attention to detail and commitment to our success.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378492123-zknw44jq.jpg",
              imageAlt: "Thomas Brown"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Service Packages"
          description="Flexible pricing designed for businesses of all sizes. Choose the perfect plan for your IT needs."
          plans={[
            {
              id: "starter",
              badge: "For Growing Teams",
              badgeIcon: Sparkles,
              price: "Starting at $2,500/mo",
              subtitle: "Essential IT support and managed services",
              buttons: [{ text: "Get Started", href: "contact" }],
              features: [
                "24/7 IT helpdesk support",
                "Network monitoring and maintenance",
                "Monthly security assessments",
                "Up to 50 devices managed",
                "Email and backup solutions"
              ]
            },
            {
              id: "professional",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "Starting at $6,500/mo",
              subtitle: "Comprehensive managed services with strategic consulting",
              buttons: [{ text: "Get Started", href: "contact" }],
              features: [
                "24/7 dedicated support team",
                "Advanced cloud infrastructure",
                "Comprehensive cybersecurity",
                "Up to 200 devices managed",
                "Strategic IT consulting",
                "Disaster recovery planning"
              ]
            },
            {
              id: "enterprise",
              badge: "For Large Organizations",
              badgeIcon: Sparkles,
              price: "Custom Pricing",
              subtitle: "Full-stack IT transformation and dedicated support",
              buttons: [{ text: "Schedule Consultation", href: "contact" }],
              features: [
                "Dedicated account manager",
                "Custom infrastructure design",
                "Enterprise security solutions",
                "Unlimited device management",
                "Multi-region cloud deployment",
                "24/7 emergency response"
              ]
            }
          ]}
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our IT services and solutions"
          faqs={[
            {
              id: "1",
              title: "What industries do you serve?",
              content: "We work with enterprises across finance, healthcare, retail, manufacturing, and technology sectors. Our solutions are customized to meet industry-specific compliance requirements and operational challenges."
            },
            {
              id: "2",
              title: "How do you ensure data security?",
              content: "We implement multi-layered security including encryption, intrusion detection, regular penetration testing, and compliance with standards like ISO 27001, HIPAA, and SOC 2. Our team monitors your systems 24/7."
            },
            {
              id: "3",
              title: "What is your response time for issues?",
              content: "Critical issues receive response within 1 hour. High-priority issues within 4 hours, and standard issues within 8 business hours. Enterprise clients receive dedicated support with SLA guarantees."
            },
            {
              id: "4",
              title: "Do you offer migration services?",
              content: "Yes, we provide comprehensive migration services including planning, execution, and validation. We specialize in migrating legacy systems to cloud infrastructure with minimal downtime."
            },
            {
              id: "5",
              title: "What are your service level agreements?",
              content: "Standard SLA is 99.5% uptime. Enterprise clients can customize SLAs up to 99.99%. All SLAs include incident response, recovery time objectives, and compensation clauses."
            },
            {
              id: "6",
              title: "How do you stay current with technology?",
              content: "Our team maintains certifications from major cloud providers and conducts continuous training. We regularly attend industry conferences and evaluate emerging technologies for client benefit."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1765378498265-trhqfpl4.jpg"
          imageAlt="Team ready to discuss your IT needs"
          buttons={[
            { text: "Get in Touch", href: "contact" },
            { text: "View Pricing", href: "pricing" }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Solutions",
              items: [
                { label: "Software Development", href: "services" },
                { label: "Cloud Infrastructure", href: "services" },
                { label: "Cybersecurity", href: "services" },
                { label: "IT Consulting", href: "services" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Team", href: "team" },
                { label: "Careers", href: "#" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Resources",
              items: [
                { label: "Documentation", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Support", href: "#" },
                { label: "FAQ", href: "faq" }
              ]
            }
          ]}
          copyrightText="© 2024 TechVision. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}