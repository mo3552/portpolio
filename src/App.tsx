import { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { PortfolioDialogs, type ModalState } from '@/components/PortfolioDialogs';
import { usePortfolioStore } from '@/hooks/usePortfolioStore';
import { Badge } from '@/components/ui/badge';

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
    addSkill,
    updateSkill,
    deleteSkill,
    addContact,
    deleteContact,
    exportJson,
    importJson,
    resetToDefault,
  } = usePortfolioStore();

  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const handleImport = async (file: File) => {
    const result = await importJson(file);
    showNotice(result.message);
  };

  const handleReset = () => {
    if (window.confirm('저장된 변경 사항을 초기화하고 기본 portfolio.json으로 되돌릴까요?')) {
      resetToDefault();
      showNotice('기본 portfolio.json 데이터로 초기화했습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header
        name={data.profile.name}
        onExportJson={() => {
          exportJson();
          showNotice('portfolio.json 파일을 다운로드했습니다.');
        }}
        onImportJson={handleImport}
        onReset={handleReset}
      />

      {notice && (
        <div className="fixed bottom-5 right-5 z-50 rounded-md border border-foreground bg-background px-4 py-2.5 text-xs font-medium text-foreground">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="font-mono text-[10px]">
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
          onEditProfile={() => setModal({ type: 'profile' })}
          onAddHighlight={() => setModal({ type: 'highlight' })}
          onDeleteHighlight={(id) => {
            deleteHighlight(id);
            showNotice('핵심 지표를 삭제했습니다.');
          }}
        />

        <ExperienceSection
          experiences={data.experiences}
          onAdd={() => setModal({ type: 'experience' })}
          onEdit={(item) => setModal({ type: 'experience', item })}
          onDelete={(id) => {
            deleteExperience(id);
            showNotice('경력 항목을 삭제했습니다.');
          }}
        />

        <ProjectsSection
          projects={data.projects}
          onAdd={() => setModal({ type: 'project' })}
          onEdit={(item) => setModal({ type: 'project', item })}
          onDelete={(id) => {
            deleteProject(id);
            showNotice('프로젝트 항목을 삭제했습니다.');
          }}
        />

        <SkillsSection
          skills={data.skills}
          onAdd={() => setModal({ type: 'skill' })}
          onEdit={(item) => setModal({ type: 'skill', item })}
          onDelete={(id) => {
            deleteSkill(id);
            showNotice('스킬 항목을 삭제했습니다.');
          }}
        />

        <ContactSection
          contacts={data.contacts}
          onAdd={() => setModal({ type: 'contact' })}
          onDelete={(id) => {
            deleteContact(id);
            showNotice('연락처 항목을 삭제했습니다.');
          }}
        />
      </main>

      <Footer name={data.profile.name} updatedAt={data.updatedAt} />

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
    </div>
  );
}

export default App;
