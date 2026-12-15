import { Badge } from '@/components/ui/badge';

interface FooterProps {
  name: string;
  updatedAt: string;
}

export function Footer({ name, updatedAt }: FooterProps) {
  const formatted = (() => {
    try {
      return new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(updatedAt));
    } catch {
      return updatedAt;
    }
  })();

  return (
    <footer className="bg-background py-8">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-3 rounded-md border border-border bg-card p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              © 2026 {name} 포트폴리오
            </span>
            <Badge variant="outline" className="font-mono text-[10px]">
              React + shadcn/ui
            </Badge>
            <Badge variant="secondary" className="font-mono text-[10px]">
              JSON Storage
            </Badge>
          </div>

          <div className="rounded-sm border border-border bg-secondary/50 px-2.5 py-1 font-mono text-[11px] tabular-nums text-muted-foreground">
            UPDATED: {formatted}
          </div>
        </div>
      </div>
    </footer>
  );
}
