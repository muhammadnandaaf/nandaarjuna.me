import { useCallback, useRef, useState } from 'react';
import { certificatesData, type Certificate } from '../models/certificate';
import { workExperiencesData, type WorkExperienceItem } from '../models/experience';
import { profileData } from '../models/profile';
import {
  PROJECT_CATEGORIES,
  academicMilestoneData,
  projectsData,
  type Project,
  type ProjectCategory,
} from '../models/project';

export interface ImagePreview {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  fallbackInitials?: string;
}

export function usePortfolioController() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('web');
  const [selectedExperience, setSelectedExperience] = useState<WorkExperienceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [previewImage, setPreviewImage] = useState<ImagePreview | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects =
    activeCategory === 'academic'
      ? []
      : projectsData.filter((project) => project.category === activeCategory);

  const categoryCounts: Record<ProjectCategory, number> = {
    web: projectsData.filter((project) => project.category === 'web').length,
    data: projectsData.filter((project) => project.category === 'data').length,
    academic: 1,
  };

  const openExperience = useCallback(
    (experience: WorkExperienceItem, triggerEl?: HTMLElement | null) => {
      lastTriggerRef.current =
        triggerEl ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      setSelectedProject(null);
      setSelectedCertificate(null);
      setPreviewImage(null);
      setSelectedExperience(experience);
    },
    [],
  );

  const closeExperience = useCallback(() => {
    setSelectedExperience(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const openProject = useCallback((project: Project, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSelectedExperience(null);
    setSelectedCertificate(null);
    setPreviewImage(null);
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
      setSelectedExperience(null);
      setSelectedProject(null);
      setPreviewImage(null);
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

  const openImagePreview = useCallback((image: ImagePreview, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSelectedExperience(null);
    setSelectedProject(null);
    setSelectedCertificate(null);
    setPreviewImage(image);
  }, []);

  const closeImagePreview = useCallback(() => {
    setPreviewImage(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((prev) => !prev), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const hasOpenModal =
    selectedExperience !== null ||
    selectedProject !== null ||
    selectedCertificate !== null ||
    previewImage !== null;

  return {
    profile: profileData,
    workExperiences: workExperiencesData,
    selectedExperience,
    openExperience,
    closeExperience,
    categories: PROJECT_CATEGORIES,
    activeCategory,
    setActiveCategory,
    filteredProjects,
    academicMilestone: academicMilestoneData,
    categoryCounts,
    selectedProject,
    openProject,
    closeProject,
    selectedCertificate,
    openCertificate,
    closeCertificate,
    previewImage,
    openImagePreview,
    closeImagePreview,
    hasOpenModal,
    certificates: certificatesData,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  };
}
