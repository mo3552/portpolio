import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  count?: number;
  addLabel: string;
  isEditMode: boolean;
  onAdd: () => void;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  count,
  addLabel,
  isEditMode,
  onAdd,
}: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-md border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <Badge variant="default" className="text-[11px] tabular-nums">
            {index}
          </Badge>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </span>
          {typeof count === 'number' && (
            <Badge variant="secondary" className="text-[11px] tabular-nums">
              {count}
            </Badge>
          )}
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      </div>

      {isEditMode && (
        <Button
          variant="add"
          size="sm"
          onClick={onAdd}
          aria-label={addLabel}
          title={addLabel}
          className="self-start sm:self-center"
        >
          <Plus className="h-4 w-4" />
          <span>{addLabel}</span>
        </Button>
      )}
    </div>
  );
}
