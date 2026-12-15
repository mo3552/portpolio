import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/SectionHeader';
import type { ContactItem, ContactType } from '@/types/portfolio';

interface ContactSectionProps {
  contacts: ContactItem[];
  isEditMode: boolean;
  onAdd: () => void;
  onDelete: (id: string) => void;
}

function getContactIcon(type: ContactType) {
  switch (type) {
    case 'email':
      return Mail;
    case 'phone':
      return Phone;
    case 'location':
      return MapPin;
    case 'github':
      return Github;
    case 'linkedin':
      return Linkedin;
    default:
      return Globe;
  }
}

export function ContactSection({
  contacts,
  isEditMode,
  onAdd,
  onDelete,
}: ContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="border-b border-border bg-secondary/20 py-12 sm:py-16">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="GET IN TOUCH"
          title="연락처"
          count={contacts.length}
          addLabel="연락처 추가"
          isEditMode={isEditMode}
          onAdd={onAdd}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact) => {
            const Icon = getContactIcon(contact.type);
            const isCopied = copiedId === contact.id;
            const isExternal = contact.href?.startsWith('http');

            return (
              <div
                key={contact.id}
                className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-4 transition-colors hover:border-foreground"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="rounded-sm border border-border bg-secondary p-1.5">
                      <Icon className="h-4 w-4 text-foreground" />
                    </div>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {contact.label}
                    </Badge>
                  </div>
                  {isEditMode && (
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 hover:border-destructive hover:text-destructive"
                      onClick={() => onDelete(contact.id)}
                      title="연락처 삭제"
                      aria-label={`${contact.label} 삭제`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>

                <p className="break-all text-sm font-semibold text-foreground">{contact.value}</p>

                <div className="flex items-center gap-1.5 border-t border-border pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleCopy(contact.id, contact.value)}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        복사됨
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        복사
                      </>
                    )}
                  </Button>
                  {contact.href && (
                    <Button asChild variant="default" size="sm" className="flex-1">
                      <a
                        href={contact.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                      >
                        열기
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            );
          })}

          {isEditMode && (
            <button
              type="button"
              onClick={onAdd}
              className="flex min-h-[140px] flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-border-strong bg-background p-4 text-xs font-semibold text-muted-foreground transition-colors hover:border-foreground hover:bg-accent hover:text-foreground"
            >
              <Plus className="h-4 w-4" />
              <span>새 연락 채널 추가</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
