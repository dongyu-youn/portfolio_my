import MainContent from '../components/MainContent';
import ExperienceSection from '../components/ExperienceSection';
import ActivitySection from '../components/ActivitySection';
import AboutSection from '../components/AboutSection';
import ProjectSection from '../components/ProjectSection';
import FaqSection from '../components/FaqSection';
import PortfolioSection from '../components/PortfolioSection';
import ServicesSection from '../components/ServicesSection';
import NewsletterSection from '../components/NewsletterSection';

function Home() {
  return (
    <div>
      <MainContent />
      <PortfolioSection />
      <ExperienceSection />
      <ActivitySection />
    
      <AboutSection />

      <NewsletterSection />
      <ProjectSection />
      <ServicesSection />

      {/* 추가 섹션 */}
    </div>
  );
}

export default Home;
