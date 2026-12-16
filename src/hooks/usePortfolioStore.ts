import { useCallback, useEffect, useState } from 'react';
import defaultDataJson from '@/data/portfolio.json';
import type {
  ContactItem,
  ExperienceItem,
  PortfolioData,
  PortfolioProfile,
  ProfileHighlight,
  ProjectItem,
  SkillItem,
} from '@/types/portfolio';
import { createId } from '@/lib/utils';

const STORAGE_KEY = 'choi-kyungmo-portfolio-json-v3';

const defaultData = defaultDataJson as PortfolioData;

// Thumbnails were resized to WebP and renamed to sequential numbers; rewrite
// old paths saved in localStorage or imported JSON so they don't break.
const LEGACY_THUMBNAILS: Record<string, string> = {
  '/portpolio/images/me2on.png': '/portpolio/images/01.webp',
  '/portpolio/images/me2on.webp': '/portpolio/images/01.webp',
  '/portpolio/images/roy.png': '/portpolio/images/02.webp',
  '/portpolio/images/roy.webp': '/portpolio/images/02.webp',
  '/portpolio/images/withus.png': '/portpolio/images/03.webp',
  '/portpolio/images/withus.webp': '/portpolio/images/03.webp',
  '/portpolio/images/ace.jpg': '/portpolio/images/04.webp',
  '/portpolio/images/ace.webp': '/portpolio/images/04.webp',
  '/portpolio/images/dreamwiz.png': '/portpolio/images/05.webp',
  '/portpolio/images/dreamwiz.webp': '/portpolio/images/05.webp',
};

function migrateLegacyThumbnails(data: PortfolioData): PortfolioData {
  return {
    ...data,
    projects: data.projects.map((project) =>
      project.image && LEGACY_THUMBNAILS[project.image]
        ? { ...project, image: LEGACY_THUMBNAILS[project.image] }
        : project
    ),
  };
}

function isValidPortfolioData(value: unknown): value is PortfolioData {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<PortfolioData>;
  return (
    Boolean(candidate.profile) &&
    Array.isArray(candidate.experiences) &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.skills) &&
    Array.isArray(candidate.contacts)
  );
}

function loadInitialData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed: unknown = JSON.parse(raw);
    if (isValidPortfolioData(parsed)) {
      return migrateLegacyThumbnails({
        ...defaultData,
        ...parsed,
        profile: {
          ...defaultData.profile,
          ...parsed.profile,
          highlights: Array.isArray(parsed.profile.highlights)
            ? parsed.profile.highlights
            : defaultData.profile.highlights,
        },
      });
    }
  } catch {
    // Fallback to default bundled JSON
  }
  return defaultData;
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(() => loadInitialData());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const updateTimestamp = (prev: PortfolioData, patch: Partial<PortfolioData>): PortfolioData => ({
    ...prev,
    ...patch,
    updatedAt: new Date().toISOString(),
  });

  // Profile & Highlights
  const updateProfile = useCallback((profilePatch: Partial<PortfolioProfile>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        profile: { ...prev.profile, ...profilePatch },
      })
    );
  }, []);

  const addHighlight = useCallback((item: Omit<ProfileHighlight, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        profile: {
          ...prev.profile,
          highlights: [...prev.profile.highlights, { ...item, id: createId('hl') }],
        },
      })
    );
  }, []);

  const deleteHighlight = useCallback((id: string) => {
    setData((prev) =>
      updateTimestamp(prev, {
        profile: {
          ...prev.profile,
          highlights: prev.profile.highlights.filter((h) => h.id !== id),
        },
      })
    );
  }, []);

  // Experiences
  const addExperience = useCallback((item: Omit<ExperienceItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        experiences: [{ ...item, id: createId('exp') }, ...prev.experiences],
      })
    );
  }, []);

  const updateExperience = useCallback((id: string, item: Omit<ExperienceItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        experiences: prev.experiences.map((e) => (e.id === id ? { ...item, id } : e)),
      })
    );
  }, []);

  const deleteExperience = useCallback((id: string) => {
    setData((prev) =>
      updateTimestamp(prev, {
        experiences: prev.experiences.filter((e) => e.id !== id),
      })
    );
  }, []);

  // Projects
  const addProject = useCallback((item: Omit<ProjectItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        projects: [{ ...item, id: createId('prj') }, ...prev.projects],
      })
    );
  }, []);

  const updateProject = useCallback((id: string, item: Omit<ProjectItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        projects: prev.projects.map((p) => (p.id === id ? { ...item, id } : p)),
      })
    );
  }, []);

  const deleteProject = useCallback((id: string) => {
    setData((prev) =>
      updateTimestamp(prev, {
        projects: prev.projects.filter((p) => p.id !== id),
      })
    );
  }, []);

  const moveProject = useCallback((id: string, direction: 'up' | 'down') => {
    setData((prev) => {
      const idx = prev.projects.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.projects.length) return prev;
      const next = [...prev.projects];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return updateTimestamp(prev, { projects: next });
    });
  }, []);

  const reorderProjects = useCallback((fromIndex: number, toIndex: number) => {
    setData((prev) => {
      if (
        fromIndex === toIndex ||
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.projects.length ||
        toIndex >= prev.projects.length
      ) {
        return prev;
      }
      const next = [...prev.projects];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return updateTimestamp(prev, { projects: next });
    });
  }, []);

  // Skills
  const addSkill = useCallback((item: Omit<SkillItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        skills: [...prev.skills, { ...item, id: createId('sk') }],
      })
    );
  }, []);

  const updateSkill = useCallback((id: string, item: Omit<SkillItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        skills: prev.skills.map((s) => (s.id === id ? { ...item, id } : s)),
      })
    );
  }, []);

  const deleteSkill = useCallback((id: string) => {
    setData((prev) =>
      updateTimestamp(prev, {
        skills: prev.skills.filter((s) => s.id !== id),
      })
    );
  }, []);

  // Contacts
  const addContact = useCallback((item: Omit<ContactItem, 'id'>) => {
    setData((prev) =>
      updateTimestamp(prev, {
        contacts: [...prev.contacts, { ...item, id: createId('ct') }],
      })
    );
  }, []);

  const deleteContact = useCallback((id: string) => {
    setData((prev) =>
      updateTimestamp(prev, {
        contacts: prev.contacts.filter((c) => c.id !== id),
      })
    );
  }, []);

  // JSON Export / Import / Reset
  const exportJson = useCallback(() => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [data]);

  const importJson = useCallback(async (file: File): Promise<{ ok: boolean; message: string }> => {
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!isValidPortfolioData(parsed)) {
        return {
          ok: false,
          message: '올바른 portfolio.json 형식이 아닙니다. (profile, experiences, projects, skills, contacts 필요)',
        };
      }
      setData(
        migrateLegacyThumbnails({
          ...parsed,
          updatedAt: new Date().toISOString(),
        })
      );
      return { ok: true, message: `${file.name} 데이터를 성공적으로 불러왔습니다.` };
    } catch {
      return { ok: false, message: 'JSON 파일을 파싱하는 데 실패했습니다.' };
    }
  }, []);

  const resetToDefault = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setData({
      ...defaultData,
      updatedAt: new Date().toISOString(),
    });
  }, []);

  return {
    data,
    updateProfile,
    addHighlight,
    deleteHighlight,
    addExperience,
    updateExperience,
    deleteExperience,
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    reorderProjects,
    addSkill,
    updateSkill,
    deleteSkill,
    addContact,
    deleteContact,
    exportJson,
    importJson,
    resetToDefault,
  };
}
