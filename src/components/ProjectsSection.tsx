import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  GripVertical,
  Layers,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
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
  onMove: (id: string, direction: 'up' | 'down') => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export function ProjectsSection({
  projects,
  isEditMode,
  onAdd,
  onEdit,
  onDelete,
  onMove,
  onReorder,
}: ProjectsSectionProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    if (!isEditMode) return;
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    if (!isEditMode || dragIndex === null) return;
    e.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (!isEditMode || dragIndex === null) return;
    if (dragIndex !== targetIndex) {
      onReorder(dragIndex, targetIndex);
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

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

        {isEditMode && projects.length > 1 && (
          <div className="mb-4 flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground">
            <GripVertical className="h-3.5 w-3.5 shrink-0 text-foreground" />
            <span>
              편집 모드에서는 카드를 <strong className="text-foreground">드래그 앤 드롭</strong>하거나{' '}
              <strong className="text-foreground">← / → 버튼</strong>으로 프로젝트 나열 순서를 변경할 수 있습니다.
            </span>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const isDragging = dragIndex === idx;
            const isDragOver = dragOverIndex === idx && dragIndex !== idx;

            return (
              <Card
                key={project.id}
                draggable={isEditMode}
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDrop={(e) => handleDrop(e, idx)}
                onDragEnd={handleDragEnd}
                className={`flex flex-col overflow-hidden bg-card transition-all ${
                  isEditMode ? 'cursor-grab active:cursor-grabbing' : ''
                } ${
                  isDragOver
                    ? 'border-2 border-foreground ring-2 ring-foreground/15'
                    : 'border-border hover:border-foreground'
                } ${isDragging ? 'opacity-50' : 'opacity-100'}`}
              >
                {/* Thumbnail area keeps the stored images' 2:1 ratio at every column count */}
                <div className="relative aspect-[2/1] w-full overflow-hidden border-b border-border bg-muted">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      width={1200}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                      draggable={false}
                    />
                  ) : (
                    <div className="bg-grid-pattern flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <div className="rounded-md border border-border-strong bg-background p-3">
                        <Layers className="h-6 w-6 text-foreground" />
                      </div>
                      <span className="rounded-sm border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                        CASE {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}

                  {project.metric && (
                    <Badge
                      variant="default"
                      className="absolute bottom-3 right-3 border-red-600 bg-red-600 text-[11px] text-white tabular-nums"
                    >
                      {project.metric}
                    </Badge>
                  )}

                  {isEditMode && (
                    <div className="absolute right-3 top-3 flex items-center gap-1">
                      <Badge
                        variant="outline"
                        className="h-7 gap-0.5 bg-background px-1.5 text-[10px] font-semibold tabular-nums"
                        title="드래그하여 순서 변경"
                      >
                        <GripVertical className="h-3 w-3" />
                        {String(idx + 1).padStart(2, '0')}
                      </Badge>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-background"
                        onClick={() => onMove(project.id, 'up')}
                        disabled={idx === 0}
                        title="이전 순서로 이동"
                        aria-label={`${project.title} 이전 순서로 이동`}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 bg-background"
                        onClick={() => onMove(project.id, 'down')}
                        disabled={idx === projects.length - 1}
                        title="다음 순서로 이동"
                        aria-label={`${project.title} 다음 순서로 이동`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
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
                        <Badge key={tech} variant="outline" className="text-[11px]">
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
            );
          })}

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
