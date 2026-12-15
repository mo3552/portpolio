# 최경모 포트폴리오

React + TypeScript + Vite + Tailwind CSS + **shadcn/ui** 기반 SPA 포트폴리오입니다.
모든 UI 요소에 명확한 Border를 적용한 구조적 디자인으로 구성되어 있으며, 데이터는 **JSON**으로 관리됩니다.

## 주요 기능

- **섹션별 `+` 추가 버튼**: 프로필 핵심 지표, 경력, 프로젝트, 스킬 인벤토리, 연락처 모든 섹션에서 `+` 버튼으로 항목 추가·수정·삭제
- **JSON 데이터 관리**:
  - 기본 데이터: `src/data/portfolio.json`
  - 런타임 변경 사항 자동 저장 (`localStorage` JSON)
  - 헤더의 **JSON 저장 / JSON 불러오기 / 초기화** 지원
- **shadcn/ui + Explicit Border 디자인**: Card, Button, Badge, Tabs, Dialog, Input, Textarea, Select 등 모든 UI 요소에 `border` 적용
- **GitHub Pages 자동 배포**: `main` 브랜치 push 시 GitHub Actions로 빌드 및 배포

## 실행 방법

```bash
npm install
npm run dev
npm run build
```

## 배포

- 저장소: https://github.com/mo3552/portpolio
- 배포 페이지: https://mo3552.github.io/portpolio/
