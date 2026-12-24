import { CertificateModal } from './components/CertificateModal';
import { CertificationSection } from './components/CertificationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { ProjectGallery } from './components/ProjectGallery';
import { ProjectModal } from './components/ProjectModal';
import { WorkExperience } from './components/WorkExperience';
import { WorkExperienceModal } from './components/WorkExperienceModal';
import { usePortfolioController } from './controllers/usePortfolioController';
import { useThemeController } from './controllers/useThemeController';

export default function App() {
  const { theme, toggleTheme } = useThemeController();
  const portfolio = usePortfolioController();

  return (
    <div className="min-h-dvh bg-neu-base text-neu-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        brandInitials={portfolio.profile.initials}
        brandLogoUrl={portfolio.profile.brandLogoUrl}
        brandName={portfolio.profile.lastName}
        navItems={portfolio.profile.navItems}
        theme={theme}
        onToggleTheme={toggleTheme}
        mobileMenuOpen={portfolio.mobileMenuOpen}
        onToggleMobileMenu={portfolio.toggleMobileMenu}
        onCloseMobileMenu={portfolio.closeMobileMenu}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero
          profile={portfolio.profile}
          onPreviewAvatar={(triggerEl) =>
            portfolio.openImagePreview(
              {
                src: portfolio.profile.avatarUrl,
                alt: portfolio.profile.avatarAlt,
                title: portfolio.profile.fullName,
                subtitle: portfolio.profile.role,
                fallbackInitials: portfolio.profile.initials,
              },
              triggerEl,
            )
          }
        />

        <WorkExperience
          experiences={portfolio.workExperiences}
          onSelectExperience={portfolio.openExperience}
        />

        <ProjectGallery
          categories={portfolio.categories}
          activeCategory={portfolio.activeCategory}
          onSelectCategory={portfolio.setActiveCategory}
          projects={portfolio.filteredProjects}
          academicMilestone={portfolio.academicMilestone}
          categoryCounts={portfolio.categoryCounts}
          onSelectProject={portfolio.openProject}
          onPreviewImage={portfolio.openImagePreview}
        />

        <CertificationSection
          certificates={portfolio.certificates}
          onSelectCertificate={portfolio.openCertificate}
          isModalOpen={
            portfolio.selectedExperience !== null ||
            portfolio.selectedProject !== null ||
            portfolio.selectedCertificate !== null ||
            portfolio.previewImage !== null
          }
        />
      </main>

      <Footer profile={portfolio.profile} />

      {portfolio.selectedExperience && (
        <WorkExperienceModal
          key={portfolio.selectedExperience.id}
          experience={portfolio.selectedExperience}
          onClose={portfolio.closeExperience}
        />
      )}

      {portfolio.previewImage && (
        <ProfileModal
          key={portfolio.previewImage.src}
          image={portfolio.previewImage}
          onClose={portfolio.closeImagePreview}
        />
      )}

      {portfolio.selectedProject && (
        <ProjectModal
          key={portfolio.selectedProject.id}
          project={portfolio.selectedProject}
          onClose={portfolio.closeProject}
        />
      )}

      {portfolio.selectedCertificate && (
        <CertificateModal
          key={portfolio.selectedCertificate.id}
          certificate={portfolio.selectedCertificate}
          onClose={portfolio.closeCertificate}
        />
      )}
    </div>
  );
}
