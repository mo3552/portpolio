import { useState } from 'react';
import { Lock } from 'lucide-react';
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

// SHA-256 hash of edit mode password (default: portpolio2026)
const DEFAULT_PASSWORD_HASH =
  'a127aff4cf028c5ca91864de968c771a51ef2fa1b1b916343714a7a913be47b6';

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface LoginDialogProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function LoginDialog({ open, onClose, onSuccess }: LoginDialogProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('비밀번호를 입력해 주세요.');
      return;
    }

    setChecking(true);
    setError(null);
    try {
      const digest = await sha256Hex(password);
      if (digest === DEFAULT_PASSWORD_HASH) {
        setPassword('');
        setError(null);
        onSuccess();
      } else {
        setError('비밀번호가 일치하지 않습니다.');
      }
    } catch {
      setError('인증 처리 중 오류가 발생했습니다.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          setPassword('');
          setError(null);
          onClose();
        }
      }}
    >
      <DialogContent className="max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="inline-flex rounded-sm border border-border bg-secondary p-1">
                <Lock className="h-3.5 w-3.5" />
              </span>
              편집 모드 로그인
            </DialogTitle>
            <DialogDescription>
              로그인해야 항목 추가·수정·삭제 및 JSON 관리가 활성화됩니다.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-1.5">
            <Label htmlFor="edit-password">비밀번호</Label>
            <Input
              id="edit-password"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="편집 비밀번호 입력"
            />
            {error && (
              <p className="rounded-sm border border-destructive/40 bg-destructive/5 px-2.5 py-1.5 text-xs font-medium text-destructive">
                {error}
              </p>
            )}
          </div>

          <p className="rounded-sm border border-border bg-secondary/50 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
            현재 브라우저 세션 동안만 편집 모드가 유지되며, 탭을 닫으면 자동으로 다시 잠깁니다.
          </p>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              취소
            </Button>
            <Button type="submit" variant="default" disabled={checking}>
              {checking ? '확인 중...' : '잠금 해제'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
