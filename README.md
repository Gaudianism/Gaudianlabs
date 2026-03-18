# GaudianLabs Landing (Vercel)

## 1. 프로젝트 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

## 2. Vercel 배포

1) GitHub에 새 저장소 생성 후 현재 폴더를 연결
2) Vercel → Add New Project → 해당 저장소 Import
3) Framework Preset: **Next.js** (자동 감지)
4) Build Command: `next build` (기본)
5) Deploy

## 3. 커스터마이징 포인트

- 폰트/컬러/타이포: `app/globals.css`
- 섹션/문구/카드: `app/page.js`
- 사이트 제목/메타: `app/layout.js`

## 4. 꼭 바꿔야 할 부분

- `email`, Telegram, 소셜 링크를 실제 계정으로 교체
- 로고/이미지/포트폴리오 URL/클라이언트 실제 로고로 교체
- `contact@gaudianlabs.io` 같은 임시 텍스트를 실제 연락처로 변경

## 5. 바로 반영 배포 체크리스트

- 모바일 레이아웃 점검
- 메뉴/CTA 클릭 확인
- 푸터 및 외부 링크 HTTPS 점검
- Lighthouse(모바일 성능) 90+ 달성 권장
