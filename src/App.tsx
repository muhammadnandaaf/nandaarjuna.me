import { CertificateModal } from './components/CertificateModal';
import { CertificationSection } from './components/CertificationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfileModal } from './components/ProfileModal';
import { ProjectGallery } from './components/ProjectGallery';
import { ProjectModal } from './components/ProjectModal';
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
        brandName={portfolio.profile.lastName}
        navItems={portfolio.profile.navItems}
        theme={theme}
        onToggleTheme={toggleTheme}
        mobileMenuOpen={portfolio.mobileMenuOpen}
        onToggleMobileMenu={portfolio.toggleMobileMenu}
        onCloseMobileMenu={portfolio.closeMobileMenu}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero profile={portfolio.profile} onPreviewAvatar={portfolio.openProfilePreview} />

        <ProjectGallery
          categories={portfolio.categories}
          activeCategory={portfolio.activeCategory}
          onSelectCategory={portfolio.setActiveCategory}
          projects={portfolio.filteredProjects}
          categoryCounts={portfolio.categoryCounts}
          onSelectProject={portfolio.openProject}
        />

        <CertificationSection
          certificates={portfolio.visibleCertificates}
          totalCount={portfolio.totalCertificates}
          hasMore={portfolio.hasMoreCertificates}
          showAll={portfolio.showAllCertificates}
          onToggleShowAll={portfolio.toggleCertificates}
          onSelectCertificate={portfolio.openCertificate}
        />
      </main>

      <Footer profile={portfolio.profile} />

      {portfolio.profilePreviewOpen && (
        <ProfileModal
          profile={portfolio.profile}
          onClose={portfolio.closeProfilePreview}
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
