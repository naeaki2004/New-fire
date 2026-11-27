# 마음테스트 (mindtest)

가벼운 심리·성향 테스트 정적 웹사이트입니다. HTML/CSS/JS만으로 만들어져 빌드 과정이 없고,
폴더를 그대로 올리면 GitHub Pages나 Cloudflare Pages에서 바로 동작합니다.

## 폴더 구조

```
mind-test-site/
├─ index.html            메인 허브 (테스트 목록 · 안내 · FAQ)
├─ test-2027-bgm.html  2027년 내 새해 운세 BGM은? (12문항 · 운세 8유형 · 실제 곡 8곡)
├─ test-kid-pokemon.html 내 아이는 어떤 포켓몬일까? (분기형 12문항 · 포켓몬 8종)
├─ test-money.html       소비·재테크 성향 테스트 (10문항 · 8유형)
├─ test-member.html      모임·직장 포지션 테스트 (10문항 · 8유형)
├─ about.html            사이트 소개
├─ privacy.html          개인정보처리방침
├─ 404.html              없는 페이지 안내
├─ css/style.css         전체 스타일 (모바일 우선, 480px 중앙 카드)
├─ js/art.js             유형별 커스텀 SVG 일러스트 (16종 + 포켓몬 8종) · 이미지 일러스트 경로
├─ js/data.js            ★ 소비·모임 테스트의 문항·결과 데이터
├─ js/data-kid.js        ★ 아이 포켓몬 테스트의 문항(분기 흐름)·결과 데이터
├─ js/data-bgm.js        ★ 2027 새해 운세 BGM 테스트의 문항·운세 8유형·매칭곡/가사
├─ assets/bgm/           ★ 2027 BGM 테스트 감성 일러스트 8장 (800×800 WebP)
├─ js/quiz.js            테스트 진행·채점·결과 카드(PNG)·공유 엔진
├─ js/main.js            메인 화면 (카드 그림, 최근 결과)
├─ assets/favicon.svg    파비콘
├─ robots.txt, sitemap.xml
└─ README.md
```

## 로컬에서 확인하기

```bash
cd projects/mind-test-site
python3 -m http.server 8123
# 브라우저에서 http://localhost:8123/ 열기
```

휴대폰에서 보려면 같은 와이파이에서 `http://<PC의 IP>:8123/` 로 접속하면 됩니다.
(파일을 더블클릭해 `file://` 로 열어도 대부분 동작하지만, 공유 링크 기능은 서버에서 여는 편이 정확합니다.)

## 배포하기

### Cloudflare Pages (무료, 추천)
1. Cloudflare 대시보드 → Workers & Pages → Create → Pages → **Upload assets**
2. 이 폴더(`mind-test-site`) 안의 파일을 그대로 업로드
3. 프로젝트 이름을 정하면 `https://프로젝트이름.pages.dev` 주소가 바로 생깁니다.

### GitHub Pages (무료)
1. 새 저장소를 만들고 이 폴더의 파일을 올리기
2. Settings → Pages → Branch: `main` / 폴더: `/ (root)` → Save
3. `https://아이디.github.io/저장소이름/` 으로 접속

## 지금 배포된 곳

- 사이트: **https://naeaki2004.github.io/New-fire/**
- 저장소: **https://github.com/naeaki2004/New-fire** (public, `main` 브랜치 / 루트 폴더)
- 주소는 `js/data.js`의 `SITE.url`, 각 HTML의 `canonical`·`og:url`·`og:image`, `sitemap.xml`,
  `robots.txt`에 이미 위 주소로 반영되어 있습니다.

## 배포 후 꼭 바꿔야 할 것

1. **사이트 이름**(원하면): `js/data.js`의 `SITE.name`과 각 페이지의 브랜드 표기.
2. **문의 이메일**: `about.html`, `privacy.html`의 `문의 이메일 준비 중` 자리에 운영자 이메일을 넣으세요.
   (공개되는 주소이니 개인 메일 대신 새로 만든 주소를 권장합니다.)
3. **OG 대표 이미지**: `assets/og-cover.png` 를 만들어 두었습니다. 필요하면 교체하세요.

## 애드센스 준비 상태

- 소개·개인정보처리방침·FAQ·안내 글까지 갖춰 심사용 기본 요건을 맞췄습니다.
- 광고 자리: `index.html` 안의 주석 처리된 `.ad-slot` 부분에 애드센스 코드를 넣고 주석을 풀면 됩니다.
- 광고를 실제로 넣은 뒤에는 `privacy.html`의 ‘4. 광고 및 제3자 서비스’ 문구가 실제와 맞는지 확인하세요.
- 애드센스는 자체 도메인(연 1~2만 원)이 있는 편이 승인에 유리합니다.

## 기능 요약

- 문항 진행 · 진행도 바(1/12, 1/10) · 뒤로 가기(이전 문항 수정 가능)
- **분기형 문항**: 아이 포켓몬 테스트는 앞의 답에 따라 다음 질문이 달라집니다.
  뒤로 가서 답을 바꾸면 그 뒤 갈래도 다시 계산됩니다. 어느 길로 가도 12문항입니다.
- 결과 유형: 요약, 특징, 칩 키워드, 찰떡궁합(아이 테스트는 친구 포켓몬)
- 아이 포켓몬 테스트 결과: **도감 번호(No.025 등) · 커스텀 포켓몬 그림 · 포켓몬 특징 · 아이 특징 · 놀이 팁 · 육아 팁**
- 결과 이미지 저장: HTML5 Canvas로 1080×1350 PNG 생성 (SNS 공유용 4:5 비율).
  아이 테스트 카드에는 도감 번호·그림·두 가지 설명이 함께 들어갑니다.
- 공유하기: Web Share API(이미지 파일 포함 가능) → 미지원 시 문구 복사로 대체
- 결과 복사: 클립보드 복사
- 공유 링크: `?r=유형코드` 로 결과 화면 바로 열기 (예: `test-money.html?r=SPC`, `test-kid-pokemon.html?r=pikachu`)
- 최근 본 결과: 브라우저 localStorage에만 저장 (서버 전송 없음)

## 문항·유형 추가하기

### 축 기반 테스트(소비·모임)
`js/data.js`에서 `questions`에 문항을 추가하고(`k` 값은 축 문자), `js/art.js`에 새 유형 그림을
추가하면 됩니다. 유형 코드는 축 조합(예: `SPC`)이며, 8조합을 모두 채우면 됩니다.

### 분기형 테스트(아이 포켓몬)
`js/data-kid.js`의 `nodes`에 문항을 추가합니다. 문항 객체는 이렇게 생겼습니다.

```js
q3a: {
  q: "질문 문구\n(줄바꿈 가능)",
  next: "q4",                    // 선택지에 next 가 없을 때 쓸 기본 다음 문항
  a: [
    { t: "선택지 A", s: { pikachu: 2, meowth: 1 }, next: "q3b" }, // s = 유형별 점수
    { t: "선택지 B", s: { squirtle: 2 } },
  ],
}
```

- `T.start` 가 첫 문항, `next` 가 없는 문항이 마지막 문항입니다.
- `T.depth`(지금은 12)와 실제로 세어지는 문항 수가 같아야 진행도 바가 맞습니다.
  갈래마다 문항 수가 달라지지 않도록 층을 맞춰 주세요.
- 채점은 “그 유형이 이 문항에서 받을 수 있었던 최대 점수” 대비 얼마나 골랐는지로 비교합니다
  (`js/quiz.js`의 `compute`). 그래서 문항마다 등장 횟수가 달라도 특정 유형이 유리해지지 않습니다.
- 결과는 `T.types`에 `dex`, `name`, `tagline`, `chips`, `desc`(아이 특징), `pokemonDesc`(포켓몬 특징),
  `play`, `tip`, `cardPokemon`, `cardKid`(카드용 한 줄), `best`, `bestWhy` 를 채우면 됩니다.
- 그림은 `js/art.js`에 `ART["kid:유형id"]` 로 추가합니다. 외부 이미지를 긁어오지 않고
  특징(귀·꼬리·불꽃·등껍질·동전 등)을 살려 SVG로 직접 그립니다.
