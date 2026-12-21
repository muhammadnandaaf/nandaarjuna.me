import { useCallback, useRef, useState } from 'react';
import { certificatesData, type Certificate } from '../models/certificate';
import { profileData } from '../models/profile';
import {
  PROJECT_CATEGORIES,
  projectsData,
  type Project,
  type ProjectCategory,
} from '../models/project';

const INITIAL_CERTIFICATES = 6;

export function usePortfolioController() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('web');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [profilePreviewOpen, setProfilePreviewOpen] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects = projectsData.filter((project) => project.category === activeCategory);

  const categoryCounts: Record<ProjectCategory, number> = {
    web: projectsData.filter((project) => project.category === 'web').length,
    data: projectsData.filter((project) => project.category === 'data').length,
  };

  const visibleCertificates = showAllCertificates
    ? certificatesData
    : certificatesData.slice(0, INITIAL_CERTIFICATES);

  const openProject = useCallback((project: Project, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSelectedCertificate(null);
    setProfilePreviewOpen(false);
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const openCertificate = useCallback(
    (certificate: Certificate, triggerEl?: HTMLElement | null) => {
      lastTriggerRef.current =
        triggerEl ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      setSelectedProject(null);
      setProfilePreviewOpen(false);
      setSelectedCertificate(certificate);
    },
    [],
  );

  const closeCertificate = useCallback(() => {
    setSelectedCertificate(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const openProfilePreview = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSelectedProject(null);
    setSelectedCertificate(null);
    setProfilePreviewOpen(true);
  }, []);

  const closeProfilePreview = useCallback(() => {
    setProfilePreviewOpen(false);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const toggleCertificates = useCallback(() => setShowAllCertificates((prev) => !prev), []);
  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((prev) => !prev), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return {
    profile: profileData,
    categories: PROJECT_CATEGORIES,
    activeCategory,
    setActiveCategory,
    filteredProjects,
    categoryCounts,
    selectedProject,
    openProject,
    closeProject,
    selectedCertificate,
    openCertificate,
    closeCertificate,
    profilePreviewOpen,
    openProfilePreview,
    closeProfilePreview,
    visibleCertificates,
    totalCertificates: certificatesData.length,
    hasMoreCertificates: certificatesData.length > INITIAL_CERTIFICATES,
    showAllCertificates,
    toggleCertificates,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  };
}
