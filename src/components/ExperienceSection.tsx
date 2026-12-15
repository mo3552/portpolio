import { Briefcase, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SectionHeader } from '@/components/SectionHeader';
import type { ExperienceItem } from '@/types/portfolio';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
  isEditMode: boolean;
  onAdd: () => void;
  onEdit: (item: ExperienceItem) => void;
  onDelete: (id: string) => void;
}

export function ExperienceSection({
  experiences,
  isEditMode,
  onAdd,
  onEdit,
  onDelete,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="border-b border-border py-12 sm:py-16">
      <div className="container">
        <SectionHeader
          index="01"
          eyebrow="CAREER TIMELINE"
          title="경력"
          count={experiences.length}
          addLabel="경력 추가"
          isEditMode={isEditMode}
          onAdd={onAdd}
        />

        {experiences.length === 0 ? (
          <Card className="border-dashed p-10 text-center">
            <p className="text-sm text-muted-foreground">등록된 경력이 없습니다.</p>
            {isEditMode && (
              <Button variant="add" size="sm" onClick={onAdd} className="mt-4">
                <Plus className="h-4 w-4" />
                첫 경력 추가하기
              </Button>
            )}
          </Card>
        ) : (
          <div className="grid gap-4">
            {experiences.map((exp) => (
              <Card
                key={exp.id}
                className="overflow-hidden border-border transition-colors hover:border-foreground"
              >
                <CardHeader className="border-b border-border bg-secondary/40 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="bg-background font-mono text-[11px] tabular-nums">
                          {exp.period}
                        </Badge>
                        {exp.current && (
                          <Badge variant="default" className="font-mono text-[10px]">
                            CURRENT
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-xl">
                          <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
                          {exp.company}
                        </h3>
                        <span className="rounded-sm border border-border bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          {exp.position}
                        </span>
                      </div>
                    </div>

                    {isEditMode && (
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => onEdit(exp)}
                          title="경력 수정"
                          aria-label={`${exp.company} 수정`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => onDelete(exp.id)}
                          title="경력 삭제"
                          aria-label={`${exp.company} 삭제`}
                          className="hover:border-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-foreground/90">{exp.description}</p>

                  {exp.achievements.length > 0 && (
                    <div className="rounded-md border border-border bg-background p-3.5">
                      <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        KEY ACHIEVEMENTS
                      </p>
                      <ul className="space-y-1.5">
                        {exp.achievements.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm leading-relaxed text-foreground/85"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 border border-foreground bg-foreground" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
