# GLOBAL AIQUANTUM FINANCIAL RESEARCH CENTER (글로벌 AIQUANTUM 금융연구센터) — gaiquantum.github.io

GitHub Pages(Jekyll)로 동작하는 센터 홈페이지입니다. 빌드 도구 설치 없이 GitHub에 올리기만 하면 자동으로 게시됩니다.

## 내용 수정 위치

| 수정할 내용 | 파일 |
|---|---|
| 센터 이름, 슬로건, 센터장 연락처 | `_config.yml` |
| 상단 메뉴 | `_data/nav.yml` |
| 연혁 (초안 — 실제 내용으로 수정) | `_data/history.yml` |
| 조직구성 (초안 — 실제 내용으로 수정) | `_data/organization.yml` |
| 주요 연구분야 8개 | `_data/research.yml` |
| 패키지 & 시스템 | `_data/packages.yml` |
| 센터장 인사말 본문 | `greeting.html` |
| 분석방법론과 수식 | `methodology.html` |
| 로고 | `assets/img/logo.svg`, `assets/img/emblem.svg` |
| 금빛 파티클 헤더 애니메이션 | `assets/js/main.js` (GoldMist) |

## 게시판 · 주간 리포트 글쓰기

`_posts/` 폴더에 `YYYY-MM-DD-제목.md` 파일을 추가합니다. `_drafts/weekly-template.md`를 복사해 쓰면 됩니다.

- 게시판 글: `categories: [board]`, `tag: "공지사항" | "연구소식" | "세미나"`, `section: /board.html`
- 주간 리포트: `categories: [weekly]`, `tag: "주간 리포트"`, `section: /weekly.html`
- 수식: `$$ ... $$` (KaTeX로 렌더링)

## 로컬 미리보기

```bash
gem install jekyll
jekyll serve   # http://localhost:4000
```
