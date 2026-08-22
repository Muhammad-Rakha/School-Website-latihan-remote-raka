import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { AnnouncementSection } from "@/components/announcement/AnnouncementSection";
import { AchievementSection } from "@/components/achievement/AchievementSection";
import { ExtracurricularSection } from "@/components/extra/ExtracurricularSection";
import { NewsSection } from "@/components/news/NewsSection";
import { GalleryPageContent } from "@/components/gallery/GalleryPageContent";
import { ContactSection } from "@/components/contact/ContactSection";
import { news } from "@/data/news";
import AdminDashboardPage from "./admin/page";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <AnnouncementSection />
      <AchievementSection />
      <ExtracurricularSection />
      <GalleryPageContent galleryImages={[]} /> {/* Placeholder for gallery content */}
      <NewsSection initialNews={news} />
      <ContactSection />
      <AdminDashboardPage />
      {/* Next up: News, Gallery, Contact */}
    </>
  );
}
