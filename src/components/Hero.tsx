import { ArrowDownRight, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { PortfolioProfile } from '@/types/portfolio';

interface HeroProps {
  profile: PortfolioProfile;
  counts: {
    experiences: number;
    projects: number;
    skills: number;
    contacts: number;
  };
  onEditProfile: () => void;
  onAddHighlight: () => void;
  onDeleteHighlight: (id: string) => void;
}

export function Hero({
  profile,
  counts,
  onEditProfile,
  onAddHighlight,
  onDeleteHighlight,
}: HeroProps) {
  return (
    <section id="hero" className="border-b border-border bg-grid-pattern py-12 sm:py-16">
      <div className="container">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Main Profile Card */}
          <Card className="border-border-strong bg-background lg:col-span-8">
            <CardContent className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {profile.availability && (
                      <Badge variant="default" className="font-mono text-[11px]">
                        {profile.availability}
                      </Badge>
                    )}
                    <Badge variant="outline" className="gap-1 font-mono text-[11px]">
                      <MapPin className="h-3 w-3" />
                      {profile.location}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onEditProfile}
                      title="프로필 수정"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>프로필 수정</span>
                    </Button>
                    <Button
                      variant="add"
                      size="icon"
                      onClick={onAddHighlight}
                      title="핵심 지표 추가"
                      aria-label="핵심 지표 추가"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2 border-t border-border pt-5">
                  {profile.englishName && (
                    <p className="font-mono text-xs font-medium tracking-[0.22em] text-muted-foreground">
                      {profile.englishName}
                    </p>
                  )}
                  <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    {profile.name}
                  </h1>
                  <p className="inline-block rounded-sm border border-border bg-secondary px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-foreground sm:text-sm">
                    {profile.title}
                  </p>
                </div>

                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {profile.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
                <Button asChild variant="default" size="sm">
                  <a href="#projects">
                    프로젝트 보기
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href="#experience">경력 살펴보기</a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href="#skills">스킬 인벤토리</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Summary Grid & Dynamic Highlights */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-2">
            {/* Live Section Counters */}
            <div className="flex flex-col justify-between rounded-md border border-border bg-card p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                EXPERIENCES
              </span>
              <span className="mt-2 font-mono text-3xl font-bold tabular-nums">
                {counts.experiences}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">등록된 경력</span>
            </div>

            <div className="flex flex-col justify-between rounded-md border border-border bg-card p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                PROJECTS
              </span>
              <span className="mt-2 font-mono text-3xl font-bold tabular-nums">
                {counts.projects}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">등록된 프로젝트</span>
            </div>

            <div className="flex flex-col justify-between rounded-md border border-border bg-card p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                SKILL INVENTORY
              </span>
              <span className="mt-2 font-mono text-3xl font-bold tabular-nums">
                {counts.skills}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">보유 기술 스택</span>
            </div>

            <div className="flex flex-col justify-between rounded-md border border-border bg-card p-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                CONTACTS
              </span>
              <span className="mt-2 font-mono text-3xl font-bold tabular-nums">
                {counts.contacts}
              </span>
              <span className="mt-1 text-xs text-muted-foreground">연락 채널</span>
            </div>

            {/* Editable Highlight Cards */}
            {profile.highlights.map((hl) => (
              <div
                key={hl.id}
                className="group relative flex flex-col justify-between rounded-md border border-border bg-card p-4 hover:border-foreground sm:col-span-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {hl.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteHighlight(hl.id)}
                    aria-label={`${hl.label} 삭제`}
                    className="rounded-sm border border-border p-1 text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
                <span className="mt-1 font-mono text-xl font-bold tracking-tight">{hl.value}</span>
                {hl.description && (
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {hl.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
