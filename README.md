# 시큐닥터 — 보안회사 웹사이트

배포 주소: https://oska0706.github.io/26-w05-web-inline/

`guide.md`의 nav / hero / services / about / contact 구조와 기존 시큐닥터 디자인을 유지했습니다. 모바일 메뉴 구현은 `gh-pages` 브랜치에 이미 있었지만 제출용 `dev`에는 반영되지 않았습니다. 기존 구현 커밋을 `dev`에 fast-forward로 반영했습니다. 768px 이하에서 메뉴 버튼을 누르면 링크를 펼치거나 접고 `aria-expanded`와 버튼 이름을 함께 갱신합니다. 연락처는 예시 값입니다.

5주차 실습① — **보안회사 원페이지 웹사이트 (인라인 제작)**

GitHub Copilot **인라인** 기능으로 보안회사 원페이지 웹사이트를 처음부터 끝까지 만들어보는 실습입니다. 섹션 하나씩 HTML을 만들고 바로 CSS로 색을 입히는 과정을 5번 반복하며 완성합니다.

## 시작하기

1. 이 저장소를 **Fork**
2. Fork한 저장소를 로컬에 **Clone**
3. [`guide.md`](./guide.md)를 따라 순서대로 진행

## 만들 결과물

```
nav (앵커링크: Hero / Services / About / Contact)
 └─ hero (회사 슬로건 + 버튼)
 └─ services (서비스 카드 3개, 각 카드에 "자세히 보기" 링크)
 └─ about (회사 소개)
 └─ contact/footer (연락처)
```

파일 구성: `index.html` / `style.css` / `script.js`

## 배포

GitHub Pages로 배포합니다. 자세한 방법은 `guide.md`를 참고하세요.

## 제출

작업이 끝나면 이 저장소(`26-w05-web-inline`)의 `main` 브랜치로 Pull Request를 보내주세요.

---

이 실습을 마친 뒤엔 같은 사이트를 Plan 모드로 다시 만들어보는 [`26-w05-web-plan`](https://github.com/kopo-kangseo-cybersec/26-w05-web-plan)으로 이동합니다.

전체 로드맵은 [`webdev-26`](https://github.com/kopo-kangseo-cybersec/webdev-26)에서 확인할 수 있습니다.
