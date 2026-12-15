import { ExternalLink, Github, Layers, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionHeader } from '@/components/SectionHeader';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  isEditMode: boolean;
  onAdd: () => void;
  onEdit: (item: ProjectItem) => void;
  onDelete: (id: string) => void;
}

export function ProjectsSection({
  projects,
  isEditMode,
  onAdd,
  onEdit,
  onDelete,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-border bg-secondary/20 py-12 sm:py-16">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="SELECTED WORKS"
          title="프로젝트"
          count={projects.length}
          addLabel="프로젝트 추가"
          isEditMode={isEditMode}
          onAdd={onAdd}
        />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Card
              key={project.id}
              className="flex flex-col overflow-hidden border-border bg-card transition-colors hover:border-foreground"
            >
              {/* Image or architectural fallback frame */}
              <div className="relative h-48 w-full overflow-hidden border-b border-border bg-muted">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="bg-grid-pattern flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <div className="rounded-md border border-border-strong bg-background p-3">
                      <Layers className="h-6 w-6 text-foreground" />
                    </div>
                    <span className="rounded-sm border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                      CASE {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}

                {project.metric && (
                  <Badge
                    variant="default"
                    className="absolute left-3 top-3 font-mono text-[11px] tabular-nums"
                  >
                    {project.metric}
                  </Badge>
                )}

                {isEditMode && (
                  <div className="absolute right-3 top-3 flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-background"
                      onClick={() => onEdit(project)}
                      title="프로젝트 수정"
                      aria-label={`${project.title} 수정`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-background hover:border-destructive hover:text-destructive"
                      onClick={() => onDelete(project.id)}
                      title="프로젝트 삭제"
                      aria-label={`${project.title} 삭제`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                )}
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold">{project.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="font-mono text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>

              {(project.link || project.github) && (
                <CardFooter className="gap-2 bg-secondary/30">
                  {project.link && (
                    <Button asChild variant="outline" size="sm">
                      <a href={project.link} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.github && (
                    <Button asChild variant="outline" size="sm">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </CardFooter>
              )}
            </Card>
          ))}

          {/* Quick + Add Card inside the grid */}
          {isEditMode && (
            <button
              type="button"
              onClick={onAdd}
              className="flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border-strong bg-background p-6 text-muted-foreground transition-colors hover:border-foreground hover:bg-accent hover:text-foreground"
            >
              <div className="rounded-md border border-border-strong bg-card p-3">
                <Plus className="h-6 w-6" />
              </div>
              <span className="text-sm font-semibold">새 프로젝트 추가</span>
              <span className="text-xs text-muted-foreground">클릭하여 JSON 데이터에 항목 추가</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
