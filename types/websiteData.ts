export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
}

export interface CommonData {
  siteName: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: SocialLinks;
}

export interface ComponentMapping {
  key: string;
  component: string;
}

export interface TemplateConfig {
  shared: {
    Header: string;
    Footer: string;
  };
  pages: {
    home: {
      components: ComponentMapping[];
    };
  };
}

export interface NavLink {
  title: string;
  path: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface CtaButton {
  text: string;
  path: string;
}

export interface YogaHeaderVariant {
  logo: string;
  navLinks: NavLink[];
  ctaButton: CtaButton;
}

export interface YogaHeroVariant {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  backgroundImage: string;
}

export interface YogaAboutVariant {
  badge: string;
  description: string;
  image: string;
  motifImage: string;
  ctaLink: string;
  ctaText: string;
}

export interface ClassItem {
  id: number;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

export interface YogaClassesVariant {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  heroImage: string;
  motifImage: string;
  items: ClassItem[];
}

export interface TrainerItem {
  id: number;
  name: string;
  role: string;
  desc: string;
  image: string;
  tags: string[];
}

export interface YogaTrainersVariant {
  badge: string;
  title: string;
  description: string;
  trainers: TrainerItem[];
}

export interface FeaturePill {
  label: string;
  icon: string;
}

export interface PackagePlan {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  period: string;
  image: string;
  features: string[];
}

export interface YogaPackagesVariant {
  badge: string;
  title: string;
  description: string;
  heroImage: string;
  featurePills: FeaturePill[];
  plans: PackagePlan[];
}

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  image: string;
}

export interface YogaGalleryVariant {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  categories: string[];
  items: GalleryItem[];
}

export interface TestimonialItem {
  id: number;
  author: string;
  text: string;
  rating?: number;
}

export interface YogaTestimonialsVariant {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  items: TestimonialItem[];
}

export interface StudioInfo {
  title: string;
  image: string;
  location: string;
  phone: string;
  address: string;
}

export interface YogaContactVariant {
  badge: string;
  title: string;
  description: string;
  studio: StudioInfo;
}

export interface YogaFooterVariant {
  logo: string;
  navLinks: FooterLink[];
  phone: string;
  email: string;
  location: string;
  copyright: string;
  poweredByUrl: string;
}

export interface YogaSections {
  Header: { variants: { YogaHeader1: YogaHeaderVariant } };
  Hero: { variants: { YogaHero1: YogaHeroVariant } };
  About: { variants: { YogaAbout1: YogaAboutVariant } };
  Classes: { variants: { YogaClasses1: YogaClassesVariant } };
  Trainers: { variants: { YogaTrainers1: YogaTrainersVariant } };
  Packages: { variants: { YogaPackages1: YogaPackagesVariant } };
  Gallery: { variants: { YogaGallery1: YogaGalleryVariant } };
  Testimonials: { variants: { YogaTestimonials1: YogaTestimonialsVariant } };
  Contact: { variants: { YogaContact1: YogaContactVariant } };
  Footer: { variants: { YogaFooter1: YogaFooterVariant } };
}

export interface WebsiteData {
  common: CommonData;
  categories: {
    Yoga: {
      templateComponents: {
        'template-1': TemplateConfig;
      };
      sections: YogaSections;
    };
  };
}