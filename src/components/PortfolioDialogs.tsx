import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { parseCsv, parseLines } from '@/lib/utils';
import {
  SKILL_CATEGORIES,
  type ContactItem,
  type ContactType,
  type ExperienceItem,
  type PortfolioProfile,
  type ProfileHighlight,
  type ProjectItem,
  type SkillCategory,
  type SkillItem,
} from '@/types/portfolio';

export type ModalState =
  | { type: 'none' }
  | { type: 'profile' }
  | { type: 'highlight' }
  | { type: 'experience'; item?: ExperienceItem }
  | { type: 'project'; item?: ProjectItem }
  | { type: 'skill'; item?: SkillItem }
  | { type: 'contact' };

interface PortfolioDialogsProps {
  modal: ModalState;
  profile: PortfolioProfile;
  onClose: () => void;
  onSaveProfile: (patch: Partial<PortfolioProfile>) => void;
  onAddHighlight: (item: Omit<ProfileHighlight, 'id'>) => void;
  onSaveExperience: (item: Omit<ExperienceItem, 'id'>, editId?: string) => void;
  onSaveProject: (item: Omit<ProjectItem, 'id'>, editId?: string) => void;
  onSaveSkill: (item: Omit<SkillItem, 'id'>, editId?: string) => void;
  onAddContact: (item: Omit<ContactItem, 'id'>) => void;
}

export function PortfolioDialogs({
  modal,
  profile,
  onClose,
  onSaveProfile,
  onAddHighlight,
  onSaveExperience,
  onSaveProject,
  onSaveSkill,
  onAddContact,
}: PortfolioDialogsProps) {
  // Profile
  const [profName, setProfName] = useState(profile.name);
  const [profEngName, setProfEngName] = useState(profile.englishName ?? '');
  const [profTitle, setProfTitle] = useState(profile.title);
  const [profDesc, setProfDesc] = useState(profile.description);
  const [profAvail, setProfAvail] = useState(profile.availability ?? '');
  const [profLoc, setProfLoc] = useState(profile.location);

  // Highlight
  const [hlLabel, setHlLabel] = useState('');
  const [hlValue, setHlValue] = useState('');
  const [hlDesc, setHlDesc] = useState('');

  // Experience
  const [expCompany, setExpCompany] = useState('');
  const [expPosition, setExpPosition] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expCurrent, setExpCurrent] = useState(false);
  const [expDesc, setExpDesc] = useState('');
  const [expSkills, setExpSkills] = useState('');
  const [expAchievements, setExpAchievements] = useState('');

  // Project
  const [prjTitle, setPrjTitle] = useState('');
  const [prjMetric, setPrjMetric] = useState('');
  const [prjDesc, setPrjDesc] = useState('');
  const [prjTech, setPrjTech] = useState('');
  const [prjImage, setPrjImage] = useState('');
  const [prjLink, setPrjLink] = useState('');
  const [prjGithub, setPrjGithub] = useState('');

  // Skill
  const [skName, setSkName] = useState('');
  const [skCategory, setSkCategory] = useState<SkillCategory>('AI & Data');
  const [skLevel, setSkLevel] = useState<number>(4);
  const [skNote, setSkNote] = useState('');

  // Contact
  const [ctType, setCtType] = useState<ContactType>('website');
  const [ctLabel, setCtLabel] = useState('');
  const [ctValue, setCtValue] = useState('');
  const [ctHref, setCtHref] = useState('');

  useEffect(() => {
    if (modal.type === 'profile') {
      setProfName(profile.name);
      setProfEngName(profile.englishName ?? '');
      setProfTitle(profile.title);
      setProfDesc(profile.description);
      setProfAvail(profile.availability ?? '');
      setProfLoc(profile.location);
    } else if (modal.type === 'highlight') {
      setHlLabel('');
      setHlValue('');
      setHlDesc('');
    } else if (modal.type === 'experience') {
      const e = modal.item;
      setExpCompany(e?.company ?? '');
      setExpPosition(e?.position ?? '');
      setExpPeriod(e?.period ?? '');
      setExpCurrent(Boolean(e?.current));
      setExpDesc(e?.description ?? '');
      setExpSkills(e?.skills.join(', ') ?? '');
      setExpAchievements(e?.achievements.join('\n') ?? '');
    } else if (modal.type === 'project') {
      const p = modal.item;
      setPrjTitle(p?.title ?? '');
      setPrjMetric(p?.metric ?? '');
      setPrjDesc(p?.description ?? '');
      setPrjTech(p?.technologies.join(', ') ?? '');
      setPrjImage(p?.image ?? '');
      setPrjLink(p?.link ?? '');
      setPrjGithub(p?.github ?? '');
    } else if (modal.type === 'skill') {
      const s = modal.item;
      setSkName(s?.name ?? '');
      setSkCategory(s?.category ?? 'AI & Data');
      setSkLevel(s?.level ?? 4);
      setSkNote(s?.note ?? '');
    } else if (modal.type === 'contact') {
      setCtType('website');
      setCtLabel('');
      setCtValue('');
      setCtHref('');
    }
  }, [modal, profile]);

  const isOpen = modal.type !== 'none';

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {modal.type === 'profile' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!profName.trim()) return;
              onSaveProfile({
                name: profName.trim(),
                englishName: profEngName.trim(),
                title: profTitle.trim(),
                description: profDesc.trim(),
                availability: profAvail.trim(),
                location: profLoc.trim(),
              });
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>프로필 정보 수정</DialogTitle>
              <DialogDescription>변경 사항은 브라우저 JSON 저장소에 즉시 반영됩니다.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prof-name">이름 *</Label>
                <Input id="prof-name" value={profName} onChange={(e) => setProfName(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prof-eng">영문명</Label>
                <Input id="prof-eng" value={profEngName} onChange={(e) => setProfEngName(e.target.value)} />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prof-title">전문 분야 / 타이틀</Label>
                <Input id="prof-title" value={profTitle} onChange={(e) => setProfTitle(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prof-loc">위치</Label>
                <Input id="prof-loc" value={profLoc} onChange={(e) => setProfLoc(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-avail">상태 배지</Label>
              <Input id="prof-avail" value={profAvail} onChange={(e) => setProfAvail(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-desc">소개 문구</Label>
              <Textarea id="prof-desc" value={profDesc} onChange={(e) => setProfDesc(e.target.value)} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">저장</Button>
            </DialogFooter>
          </form>
        )}

        {modal.type === 'highlight' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!hlLabel.trim() || !hlValue.trim()) return;
              onAddHighlight({
                label: hlLabel.trim().toUpperCase(),
                value: hlValue.trim(),
                description: hlDesc.trim(),
              });
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>핵심 지표 추가</DialogTitle>
              <DialogDescription>상단 프로필 영역에 표시될 강조 카드를 추가합니다.</DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="hl-label">라벨 *</Label>
              <Input id="hl-label" placeholder="예: OPEN SOURCE" value={hlLabel} onChange={(e) => setHlLabel(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hl-value">값 *</Label>
              <Input id="hl-value" placeholder="예: 12+ REPOS" value={hlValue} onChange={(e) => setHlValue(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hl-desc">설명</Label>
              <Input id="hl-desc" placeholder="간단한 부연 설명" value={hlDesc} onChange={(e) => setHlDesc(e.target.value)} />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">추가</Button>
            </DialogFooter>
          </form>
        )}

        {modal.type === 'experience' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!expCompany.trim() || !expPosition.trim() || !expPeriod.trim()) return;
              onSaveExperience(
                {
                  company: expCompany.trim(),
                  position: expPosition.trim(),
                  period: expPeriod.trim(),
                  current: expCurrent,
                  description: expDesc.trim(),
                  skills: parseCsv(expSkills),
                  achievements: parseLines(expAchievements),
                },
                modal.item?.id
              );
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>{modal.item ? '경력 수정' : '새 경력 추가'}</DialogTitle>
              <DialogDescription>경력 사항을 입력하면 JSON 데이터에 바로 반영됩니다.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="exp-company">회사명 *</Label>
                <Input id="exp-company" value={expCompany} onChange={(e) => setExpCompany(e.target.value)} placeholder="예: 아이스테이징아시아" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="exp-position">직책/역할 *</Label>
                <Input id="exp-position" value={expPosition} onChange={(e) => setExpPosition(e.target.value)} placeholder="예: 개발팀장" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exp-period">근무 기간 *</Label>
              <Input id="exp-period" value={expPeriod} onChange={(e) => setExpPeriod(e.target.value)} placeholder="예: 2026.05 — PRESENT" required />
            </div>
            <label className="flex items-center gap-2 rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={expCurrent}
                onChange={(e) => setExpCurrent(e.target.checked)}
                className="h-4 w-4 accent-foreground"
              />
              현재 재직 중 (CURRENT 배지 표시)
            </label>
            <div className="space-y-1.5">
              <Label htmlFor="exp-desc">업무 설명</Label>
              <Textarea id="exp-desc" value={expDesc} onChange={(e) => setExpDesc(e.target.value)} placeholder="담당 업무 요약" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exp-skills">사용 기술 (쉼표로 구분)</Label>
              <Input id="exp-skills" value={expSkills} onChange={(e) => setExpSkills(e.target.value)} placeholder="React, TypeScript, Python" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="exp-ach">주요 성과 (줄바꿈으로 구분)</Label>
              <Textarea id="exp-ach" value={expAchievements} onChange={(e) => setExpAchievements(e.target.value)} placeholder="응답 속도 25% 개선&#10;장애 발생률 40% 감소" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">{modal.item ? '수정 저장' : '경력 추가'}</Button>
            </DialogFooter>
          </form>
        )}

        {modal.type === 'project' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!prjTitle.trim()) return;
              onSaveProject(
                {
                  title: prjTitle.trim(),
                  metric: prjMetric.trim(),
                  description: prjDesc.trim(),
                  technologies: parseCsv(prjTech),
                  image: prjImage.trim(),
                  link: prjLink.trim(),
                  github: prjGithub.trim(),
                },
                modal.item?.id
              );
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>{modal.item ? '프로젝트 수정' : '새 프로젝트 추가'}</DialogTitle>
              <DialogDescription>프로젝트 카드 정보를 입력해 포트폴리오에 추가합니다.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prj-title">프로젝트명 *</Label>
                <Input id="prj-title" value={prjTitle} onChange={(e) => setPrjTitle(e.target.value)} placeholder="예: AI 에이전트 플랫폼" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prj-metric">핵심 성과 / 기간</Label>
                <Input id="prj-metric" value={prjMetric} onChange={(e) => setPrjMetric(e.target.value)} placeholder="예: 응답 속도 25% 개선" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prj-desc">설명</Label>
              <Textarea id="prj-desc" value={prjDesc} onChange={(e) => setPrjDesc(e.target.value)} placeholder="프로젝트 목적, 역할, 결과 요약" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prj-tech">기술 스택 (쉼표로 구분)</Label>
              <Input id="prj-tech" value={prjTech} onChange={(e) => setPrjTech(e.target.value)} placeholder="React, Vite, Tailwind, shadcn/ui" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prj-image">이미지 URL (선택)</Label>
              <Input id="prj-image" value={prjImage} onChange={(e) => setPrjImage(e.target.value)} placeholder="/portpolio/images/example.png 또는 https://..." />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prj-link">Live Demo URL</Label>
                <Input id="prj-link" value={prjLink} onChange={(e) => setPrjLink(e.target.value)} placeholder="https://..." />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prj-github">GitHub URL</Label>
                <Input id="prj-github" value={prjGithub} onChange={(e) => setPrjGithub(e.target.value)} placeholder="https://github.com/..." />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">{modal.item ? '수정 저장' : '프로젝트 추가'}</Button>
            </DialogFooter>
          </form>
        )}

        {modal.type === 'skill' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!skName.trim()) return;
              onSaveSkill(
                {
                  name: skName.trim(),
                  category: skCategory,
                  level: skLevel,
                  note: skNote.trim(),
                },
                modal.item?.id
              );
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>{modal.item ? '스킬 수정' : '새 스킬 추가'}</DialogTitle>
              <DialogDescription>스킬 인벤토리에 기술 스택과 숙련도(Lv.1–5)를 추가합니다.</DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="sk-name">스킬명 *</Label>
              <Input id="sk-name" value={skName} onChange={(e) => setSkName(e.target.value)} placeholder="예: shadcn/ui · Radix UI" required />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>카테고리</Label>
                <Select value={skCategory} onValueChange={(v) => setSkCategory(v as SkillCategory)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SKILL_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>숙련도 (Lv.1 ~ Lv.5)</Label>
                <div className="flex h-9 items-center gap-1">
                  {[1, 2, 3, 4, 5].map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setSkLevel(lv)}
                      className={`h-full flex-1 rounded-sm border font-mono text-xs font-semibold transition-colors ${
                        lv <= skLevel
                          ? 'border-foreground bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:border-foreground'
                      }`}
                    >
                      {lv}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sk-note">메모 (선택)</Label>
              <Input id="sk-note" value={skNote} onChange={(e) => setSkNote(e.target.value)} placeholder="활용 경험이나 특이사항" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">{modal.item ? '수정 저장' : '스킬 추가'}</Button>
            </DialogFooter>
          </form>
        )}

        {modal.type === 'contact' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!ctLabel.trim() || !ctValue.trim()) return;
              onAddContact({
                type: ctType,
                label: ctLabel.trim().toUpperCase(),
                value: ctValue.trim(),
                href: ctHref.trim(),
              });
              onClose();
            }}
          >
            <DialogHeader>
              <DialogTitle>새 연락처 추가</DialogTitle>
              <DialogDescription>이메일, 블로그, GitHub 등 새 연락 채널을 추가합니다.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>유형</Label>
                <Select value={ctType} onValueChange={(v) => setCtType(v as ContactType)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone</SelectItem>
                    <SelectItem value="location">Location</SelectItem>
                    <SelectItem value="github">GitHub</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="website">Website</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ct-label">라벨 *</Label>
                <Input id="ct-label" value={ctLabel} onChange={(e) => setCtLabel(e.target.value)} placeholder="예: BLOG" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ct-value">표시 값 *</Label>
              <Input id="ct-value" value={ctValue} onChange={(e) => setCtValue(e.target.value)} placeholder="예: velog.io/@mo3552" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ct-href">링크 URL (선택)</Label>
              <Input id="ct-href" value={ctHref} onChange={(e) => setCtHref(e.target.value)} placeholder="https://..., mailto:..., tel:..." />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>취소</Button>
              <Button type="submit" variant="default">연락처 추가</Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
