import { useRef, useState } from 'react';
import { Download, Lock, LockOpen, Menu, RotateCcw, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  name: string;
  isEditMode: boolean;
  onToggleLock: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onReset: () => void;
}

const navLinks = [
  { href: '#hero', label: '소개' },
  { href: '#experience', label: '경력' },
  { href: '#projects', label: '프로젝트' },
  { href: '#skills', label: '스킬 인벤토리' },
  { href: '#contact', label: '연락처' },
];

export function Header({
  name,
  isEditMode,
  onToggleLock,
  onExportJson,
  onImportJson,
  onReset,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
    }
    e.target.value = '';
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container flex h-16 items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 transition-colors hover:border-foreground"
        >
          <span className="h-2 w-2 rounded-full bg-foreground" />
          <span className="text-sm font-bold tracking-tight">{name} 포트폴리오</span>
          {isEditMode && (
            <Badge variant="default" className="hidden text-[10px] sm:inline-flex">
              편집 중
            </Badge>
          )}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          {isEditMode && (
            <div className="hidden items-center gap-1.5 md:flex">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                title="JSON 파일 불러오기"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>JSON 불러오기</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onExportJson}
                title="현재 데이터를 portfolio.json으로 저장"
              >
                <Download className="h-3.5 w-3.5" />
                <span>JSON 저장</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onReset}
                title="기본 portfolio.json으로 초기화"
                aria-label="초기화"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}

          {/* Lock / Login Button */}
          <Button
            variant={isEditMode ? 'default' : 'outline'}
            size="sm"
            onClick={onToggleLock}
            title={isEditMode ? '편집 모드 잠그기 (로그아웃)' : '편집 모드 로그인'}
            aria-label={isEditMode ? '편집 모드 잠그기' : '편집 모드 로그인'}
          >
            {isEditMode ? (
              <>
                <LockOpen className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">잠그기</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">편집 로그인</span>
              </>
            )}
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container flex flex-col gap-2 py-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md border border-border bg-card px-3 py-2 text-center text-xs font-medium hover:border-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
            {isEditMode && (
              <div className="flex flex-wrap gap-1.5 border-t border-border pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    fileInputRef.current?.click();
                    setMobileMenuOpen(false);
                  }}
                >
                  <Upload className="h-3.5 w-3.5" />
                  JSON 불러오기
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    onExportJson();
                    setMobileMenuOpen(false);
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  JSON 저장
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onReset();
                    setMobileMenuOpen(false);
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  초기화
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
