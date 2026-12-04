import HeroSection from '@/components/HeroSection';
import About from '@/components/About';
import ClassesSection from '@/components/ClassesSection';
import TrainersSection from '@/components/TrainersSection';
import PackageSection from '@/components/PackageSection';
import Gallery from '@/components/GallerySection';
import Testimonials from '@/components/Testimonials';
import ContactSection from '@/components/ContactSection';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';

const websiteData = rawData as WebsiteData;

const componentMap: Record<string, React.ComponentType> = {
  YogaHero1: HeroSection,
  YogaAbout1: About,
  YogaClasses1: ClassesSection,
  YogaTrainers1: TrainersSection,
  YogaPackages1: PackageSection,
  YogaGallery1: Gallery,
  YogaTestimonials1: Testimonials,
  YogaContact1: ContactSection,
};

export default function HomePage() {
  const homeComponents =
    websiteData?.categories?.Yoga?.templateComponents?.['template-1']?.pages?.home?.components;

  if (!homeComponents) return null;

  return (
    <main className="min-h-screen bg-[#FAF8F5] overflow-x-hidden">
      {homeComponents.map((item) => {
        const Component = componentMap[item.component];
        if (!Component) return null;

        return (
          <div key={item.key} id={item.key.toLowerCase()}>
            <Component />
          </div>
        );
      })}
    </main>
  );
}