import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SectionHeader } from '@/components/SectionHeader';
import { SKILL_CATEGORIES, type SkillItem } from '@/types/portfolio';

interface SkillsSectionProps {
  skills: SkillItem[];
  isEditMode: boolean;
  onAdd: () => void;
  onEdit: (item: SkillItem) => void;
  onDelete: (id: string) => void;
}

const LEVELS = [1, 2, 3, 4, 5];

export function SkillsSection({
  skills,
  isEditMode,
  onAdd,
  onEdit,
  onDelete,
}: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredSkills =
    selectedCategory === 'ALL'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="border-b border-border py-12 sm:py-16">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="SKILL INVENTORY"
          title="스킬 인벤토리"
          count={skills.length}
          addLabel="스킬 추가"
          isEditMode={isEditMode}
          onAdd={onAdd}
        />

        {/* Category Filter Tabs */}
        <div className="mb-6 overflow-x-auto">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList>
              <TabsTrigger value="ALL" className="gap-1.5">
                전체
                <span className="rounded-sm border border-border bg-muted px-1.5 py-0 font-mono text-[10px] tabular-nums">
                  {skills.length}
                </span>
              </TabsTrigger>
              {SKILL_CATEGORIES.map((category) => {
                const count = skills.filter((s) => s.category === category).length;
                return (
                  <TabsTrigger key={category} value={category} className="gap-1.5">
                    {category}
                    <span className="rounded-sm border border-border bg-muted px-1.5 py-0 font-mono text-[10px] tabular-nums">
                      {count}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        {/* Inventory Grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 transition-colors hover:border-foreground"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {skill.category}
                  </Badge>
                  <h3 className="text-sm font-bold leading-snug text-foreground">{skill.name}</h3>
                </div>
                {isEditMode && (
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => onEdit(skill)}
                      title="스킬 수정"
                      aria-label={`${skill.name} 수정`}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 hover:border-destructive hover:text-destructive"
                      onClick={() => onDelete(skill.id)}
                      title="스킬 삭제"
                      aria-label={`${skill.name} 삭제`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>

              {skill.note && (
                <p className="text-xs leading-relaxed text-muted-foreground">{skill.note}</p>
              )}

              {/* Bordered 5-segment proficiency meter */}
              <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                <div className="flex flex-1 items-center gap-1">
                  {LEVELS.map((lv) => (
                    <span
                      key={lv}
                      className={`h-2.5 flex-1 rounded-[2px] border ${
                        lv <= skill.level
                          ? 'border-foreground bg-foreground'
                          : 'border-border bg-secondary'
                      }`}
                    />
                  ))}
                </div>
                <Badge variant="outline" className="font-mono text-[10px] font-semibold tabular-nums">
                  Lv.{skill.level}
                </Badge>
              </div>
            </div>
          ))}

          {/* Quick + Skill card */}
          {isEditMode && (
            <button
              type="button"
              onClick={onAdd}
              className="flex min-h-[120px] items-center justify-center gap-2 rounded-md border border-dashed border-border-strong bg-background p-4 text-xs font-semibold text-muted-foreground transition-colors hover:border-foreground hover:bg-accent hover:text-foreground"
            >
              <Plus className="h-4 w-4" />
              <span>스킬 인벤토리에 항목 추가</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
