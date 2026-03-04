"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import AboutMetric from "@/components/sections/about/AboutMetric";
import TestimonialCardTwo from "@/components/sections/testimonial/TestimonialCardTwo";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Sparkles, Briefcase, Star, Target, Zap, Palette, Lightbulb, Award, Users, TrendingUp, Globe, MessageSquare } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="medium"
      background="blurBottom"
      cardStyle="soft-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Studio"
          navItems={[
            { name: "Work", id: "portfolio" },
            { name: "About", id: "about" },
            { name: "Services", id: "features" },
            { name: "Contact", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Design and strategy that drives results"
          description="Explore my latest projects and see how I solve creative challenges. Let's build something great together."
          background={{ variant: "sparkles-gradient" }}
          tag="Creative Professional"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View My Work", href: "#portfolio" },
            { text: "Let's Connect", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/elegant-cozy-office-lifestyle_23-2149636247.jpg"
          imageAlt="portfolio creative workspace design"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardThree
          title="Featured Work"
          description="Curated selection of recent projects demonstrating design excellence and strategic problem-solving across multiple disciplines."
          tag="Portfolio"
          tagIcon={Briefcase}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="bento-grid"
          products={[
            {
              id: "1",              name: "Brand Identity System",              price: "View Project",              imageSrc: "http://img.b2bpic.net/free-photo/laptop-gadget-device-notebook-blank-space-concept_53876-16514.jpg?_wi=1",              imageAlt: "design project mockup case study"},
            {
              id: "2",              name: "Digital Product Design",              price: "View Project",              imageSrc: "http://img.b2bpic.net/free-vector/flat-design-creative-portfolio-templates_23-2149202869.jpg?_wi=1",              imageAlt: "branding creative portfolio design work"},
            {
              id: "3",              name: "Marketing Campaign",              price: "View Project",              imageSrc: "http://img.b2bpic.net/free-photo/business-man-looking-analyzing-projects-his-laptop-computer-tablet_342744-943.jpg?_wi=1",              imageAlt: "web design digital interface project"},
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyFive
          title="Services & Expertise"
          description="Comprehensive creative solutions tailored to elevate your brand and drive measurable results."
          tag="What I Do"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="depth-3d"
          features={[
            {
              title: "Brand Strategy",              description: "Develop compelling brand narratives and visual identities that resonate with your target audience.",              icon: Target,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/laptop-gadget-device-notebook-blank-space-concept_53876-16514.jpg?_wi=2",                  imageAlt: "Brand strategy showcase"},
                {
                  imageSrc: "http://img.b2bpic.net/free-vector/flat-design-creative-portfolio-templates_23-2149202869.jpg?_wi=2",                  imageAlt: "Brand identity example"},
              ],
            },
            {
              title: "Digital Design",              description: "Create intuitive user experiences and visually stunning interfaces for web and mobile platforms.",              icon: Zap,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/business-man-looking-analyzing-projects-his-laptop-computer-tablet_342744-943.jpg?_wi=2",                  imageAlt: "Digital design work"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/laptop-gadget-device-notebook-blank-space-concept_53876-16514.jpg?_wi=3",                  imageAlt: "UI/UX design example"},
              ],
            },
            {
              title: "Visual Communication",              description: "Transform complex ideas into clear, compelling visual narratives that tell your story effectively.",              icon: Palette,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-vector/flat-design-creative-portfolio-templates_23-2149202869.jpg?_wi=3",                  imageAlt: "Visual design example"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/business-man-looking-analyzing-projects-his-laptop-computer-tablet_342744-943.jpg?_wi=3",                  imageAlt: "Communication design"},
              ],
            },
            {
              title: "Strategic Consulting",              description: "Partner with you to align creative solutions with business objectives and drive growth.",              icon: Lightbulb,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/laptop-gadget-device-notebook-blank-space-concept_53876-16514.jpg?_wi=4",                  imageAlt: "Strategic consulting"},
                {
                  imageSrc: "http://img.b2bpic.net/free-vector/flat-design-creative-portfolio-templates_23-2149202869.jpg?_wi=4",                  imageAlt: "Business strategy"},
              ],
            },
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Over a decade of experience transforming ideas into impactful visual solutions that drive real business results and create lasting connections with audiences."
          useInvertedBackground={false}
          metricsAnimation="blur-reveal"
          metrics={[
            {
              icon: Award,
              label: "Projects Completed",              value: "150+"},
            {
              icon: Users,
              label: "Satisfied Clients",              value: "50+"},
            {
              icon: TrendingUp,
              label: "Industries Served",              value: "25+"},
            {
              icon: Globe,
              label: "International Reach",              value: "30 Countries"},
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Clients Say"
          description="Trusted by leading brands and innovative organizations who've experienced the impact of strategic creative work."
          tag="Testimonials"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              role: "Marketing Director",              testimonial: "Exceptional work that truly elevated our brand presence. The strategic insights combined with stunning visual execution transformed our market perception.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1",              imageAlt: "portrait professional headshot person"},
            {
              id: "2",              name: "Michael Chen",              role: "Founder & CEO",              testimonial: "Professional, collaborative, and results-driven. Delivered a comprehensive brand identity that resonated perfectly with our target audience.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2",              imageAlt: "portrait professional headshot person"},
            {
              id: "3",              name: "Emily Rodriguez",              role: "Creative Lead",              testimonial: "Outstanding attention to detail and understanding of our vision. The final deliverables exceeded expectations and drove measurable engagement increases.",              imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg",              imageAlt: "portrait professional headshot person"},
            {
              id: "4",              name: "David Kim",              role: "Product Manager",              testimonial: "Brought our complex product story to life with clarity and sophistication. A true partner in our success.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=3",              imageAlt: "portrait professional headshot person"},
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to start your next project? Let's discuss how we can create something remarkable together."
          animationType="entrance-slide"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          buttons={[
            { text: "Get in Touch", href: "mailto:hello@studio.com" },
            { text: "Schedule a Call", href: "#" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Navigate",              items: [
                { label: "Home", href: "/" },
                { label: "Work", href: "#portfolio" },
                { label: "About", href: "#about" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "Brand Strategy", href: "#features" },
                { label: "Digital Design", href: "#features" },
                { label: "Consulting", href: "#features" },
              ],
            },
            {
              title: "Connect",              items: [
                { label: "Contact", href: "#contact" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Instagram", href: "https://instagram.com" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ],
            },
          ]}
          bottomLeftText="© 2025 Creative Studio. All rights reserved."
          bottomRightText="Crafted with intention and expertise"
        />
      </div>
    </ThemeProvider>
  );
}
