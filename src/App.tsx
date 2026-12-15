import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { PortfolioDialogs, type ModalState } from '@/components/PortfolioDialogs';
import { LoginDialog } from '@/components/LoginDialog';
import { usePortfolioStore } from '@/hooks/usePortfolioStore';
import { Badge } from '@/components/ui/badge';

const EDIT_SESSION_KEY = 'choi-kyungmo-portfolio-edit-mode';

function App() {
  const {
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
  } = usePortfolioStore();

  const [isEditMode, setIsEditMode] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(EDIT_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [loginOpen, setLoginOpen] = useState(false);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (isEditMode) {
        window.sessionStorage.setItem(EDIT_SESSION_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(EDIT_SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [isEditMode]);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const handleToggleLock = () => {
    if (isEditMode) {
      setIsEditMode(false);
      setModal({ type: 'none' });
      showNotice('편집 모드를 잠갔습니다.');
    } else {
      setLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setLoginOpen(false);
    setIsEditMode(true);
    showNotice('편집 모드가 활성화되었습니다.');
  };

  const requireEdit = (fn: () => void) => {
    if (!isEditMode) {
      setLoginOpen(true);
      return;
    }
    fn();
  };

  const handleImport = async (file: File) => {
    if (!isEditMode) return;
    const result = await importJson(file);
    showNotice(result.message);
  };

  const handleReset = () => {
    if (!isEditMode) return;
    if (window.confirm('저장된 변경 사항을 초기화하고 기본 portfolio.json으로 되돌릴까요?')) {
      resetToDefault();
      showNotice('기본 portfolio.json 데이터로 초기화했습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        name={data.profile.name}
        isEditMode={isEditMode}
        onToggleLock={handleToggleLock}
        onExportJson={() => {
          if (!isEditMode) return;
          exportJson();
          showNotice('portfolio.json 파일을 다운로드했습니다.');
        }}
        onImportJson={handleImport}
        onReset={handleReset}
      />

      {notice && (
        <div className="fixed bottom-5 right-5 z-50 rounded-md border border-foreground bg-background px-4 py-2.5 text-xs font-medium text-foreground">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="text-[10px]">
              INFO
            </Badge>
            <span>{notice}</span>
          </div>
        </div>
      )}

      <main>
        <Hero
          profile={data.profile}
          counts={{
            experiences: data.experiences.length,
            projects: data.projects.length,
            skills: data.skills.length,
            contacts: data.contacts.length,
          }}
          isEditMode={isEditMode}
          onEditProfile={() => requireEdit(() => setModal({ type: 'profile' }))}
          onAddHighlight={() => requireEdit(() => setModal({ type: 'highlight' }))}
          onDeleteHighlight={(id) =>
            requireEdit(() => {
              deleteHighlight(id);
              showNotice('핵심 지표를 삭제했습니다.');
            })
          }
        />

        <ExperienceSection
          experiences={data.experiences}
          isEditMode={isEditMode}
          onAdd={() => requireEdit(() => setModal({ type: 'experience' }))}
          onEdit={(item) => requireEdit(() => setModal({ type: 'experience', item }))}
          onDelete={(id) =>
            requireEdit(() => {
              deleteExperience(id);
              showNotice('경력 항목을 삭제했습니다.');
            })
          }
        />

        <ProjectsSection
          projects={data.projects}
          isEditMode={isEditMode}
          onAdd={() => requireEdit(() => setModal({ type: 'project' }))}
          onEdit={(item) => requireEdit(() => setModal({ type: 'project', item }))}
          onDelete={(id) =>
            requireEdit(() => {
              deleteProject(id);
              showNotice('프로젝트 항목을 삭제했습니다.');
            })
          }
          onMove={(id, direction) =>
            requireEdit(() => {
              moveProject(id, direction);
              showNotice('프로젝트 순서를 변경했습니다.');
            })
          }
          onReorder={(fromIndex, toIndex) =>
            requireEdit(() => {
              reorderProjects(fromIndex, toIndex);
              showNotice('프로젝트 순서를 변경했습니다.');
            })
          }
        />

        <SkillsSection
          skills={data.skills}
          isEditMode={isEditMode}
          onAdd={() => requireEdit(() => setModal({ type: 'skill' }))}
          onEdit={(item) => requireEdit(() => setModal({ type: 'skill', item }))}
          onDelete={(id) =>
            requireEdit(() => {
              deleteSkill(id);
              showNotice('스킬 항목을 삭제했습니다.');
            })
          }
        />

        <ContactSection
          contacts={data.contacts}
          isEditMode={isEditMode}
          onAdd={() => requireEdit(() => setModal({ type: 'contact' }))}
          onDelete={(id) =>
            requireEdit(() => {
              deleteContact(id);
              showNotice('연락처 항목을 삭제했습니다.');
            })
          }
        />
      </main>

      <Footer name={data.profile.name} updatedAt={data.updatedAt} />

      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {isEditMode && (
        <PortfolioDialogs
          modal={modal}
          profile={data.profile}
          onClose={() => setModal({ type: 'none' })}
          onSaveProfile={(patch) => {
            updateProfile(patch);
            showNotice('프로필 정보를 수정했습니다.');
          }}
          onAddHighlight={(item) => {
            addHighlight(item);
            showNotice('새 핵심 지표를 추가했습니다.');
          }}
          onSaveExperience={(item, editId) => {
            if (editId) {
              updateExperience(editId, item);
              showNotice('경력 항목을 수정했습니다.');
            } else {
              addExperience(item);
              showNotice('새 경력을 추가했습니다.');
            }
          }}
          onSaveProject={(item, editId) => {
            if (editId) {
              updateProject(editId, item);
              showNotice('프로젝트 항목을 수정했습니다.');
            } else {
              addProject(item);
              showNotice('새 프로젝트를 추가했습니다.');
            }
          }}
          onSaveSkill={(item, editId) => {
            if (editId) {
              updateSkill(editId, item);
              showNotice('스킬 항목을 수정했습니다.');
            } else {
              addSkill(item);
              showNotice('새 스킬을 인벤토리에 추가했습니다.');
            }
          }}
          onAddContact={(item) => {
            addContact(item);
            showNotice('새 연락처를 추가했습니다.');
          }}
        />
      )}
    </div>
  );
}

export default App;
