# 햄스터 5종 생성 가이드

## 핵심: 이질감 방지 방법

Recraft.ai의 **Style Reference** 기능을 반드시 사용하세요.
골든 햄스터를 먼저 생성하고, 그 이미지를 스타일 기준으로 등록한 뒤
나머지 4종을 동일 스타일로 생성하면 화풍이 일치합니다.

### Recraft.ai Style Reference 사용법
1. recraft.ai 접속 → 새 이미지 생성
2. 왼쪽 패널 → **"Styles"** → **"Create Style"**
3. 골든 햄스터 SVG 업로드 → 스타일 저장
4. 이후 모든 생성 시 해당 스타일 선택

---

## 공통 Base Prompt (모든 종에 포함)

```
chibi app mascot, clean flat vector illustration,
bold black outlines, round chubby body,
big round black eyes with small white highlight dot,
pink rosy cheeks, sitting pose facing front,
white background, no texture, no sketch, no shadow,
same proportions and style as reference
```

---

## 종별 프롬프트

### 1. Golden (기준 — 이미 생성됨)
```
cute chubby golden hamster, warm golden yellow fur (#ECAF5C),
darker orange shading on sides, cream white belly,
pink inner ears, holding a small sunflower seed,
[+ Base Prompt]
```
→ 파일명: `hamster_golden.svg`

---

### 2. Panda
```
cute chubby panda hamster, white fur body,
black patches around both eyes like a panda,
black round ears, white belly, black and white only,
no other colors except pink cheeks and black eyes,
[+ Base Prompt]
```
→ 파일명: `hamster_panda.svg`

---

### 3. Djungarian / Winter White (정글리안)
```
cute chubby Djungarian hamster (Winter White dwarf hamster),
gray-brown fur on back, single thin dark gray dorsal stripe down the spine,
white underside and belly, small rounded ears,
compact tiny round body smaller than golden hamster,
slightly bluish-gray tint to fur,
[+ Base Prompt]
```
→ 파일명: `hamster_dwarf.svg`

---

### 4. Cream
```
cute chubby cream hamster (Syrian hamster cream color variant),
ivory cream white fur all over,
very soft peachy-pink belly, light beige rounded ears,
gentle warm pastel tones overall, no strong contrast,
softest and fluffiest looking of all hamsters,
[+ Base Prompt]
```
→ 파일명: `hamster_cream.svg`

---

### 5. Roborovski (로보로브스키)
```
cute chubby Roborovski hamster, smallest hamster species,
sandy golden-brown fur on back, pure white belly,
distinctive white eyebrow spots above each eye (key feature),
no dorsal stripe, very round tiny compact body,
short small rounded ears, warm sandy and white color scheme,
[+ Base Prompt]
```
→ 파일명: `hamster_robo.svg`

---

## 복붙용 완성 프롬프트 (Base Prompt 포함)

> Recraft.ai에 그대로 붙여넣기

### hamster_panda.svg
```
cute chubby panda hamster, white fur body, black patches around both eyes like a panda, black round ears, white belly, black and white only, no other colors except pink cheeks and black eyes, chibi app mascot, clean flat vector illustration, bold black outlines, round chubby body, big round black eyes with small white highlight dot, pink rosy cheeks, sitting pose facing front, white background, no texture, no sketch, no shadow, same proportions and style as reference
```

### hamster_dwarf.svg (정글리안)
```
cute chubby Djungarian hamster (Winter White dwarf hamster), gray-brown fur on back, single thin dark gray dorsal stripe down the spine, white underside and belly, small rounded ears, compact tiny round body smaller than golden hamster, slightly bluish-gray tint to fur, chibi app mascot, clean flat vector illustration, bold black outlines, round chubby body, big round black eyes with small white highlight dot, pink rosy cheeks, sitting pose facing front, white background, no texture, no sketch, no shadow, same proportions and style as reference
```

### hamster_cream.svg
```
cute chubby cream hamster (Syrian hamster cream color variant), ivory cream white fur all over, very soft peachy-pink belly, light beige rounded ears, gentle warm pastel tones overall, no strong contrast, softest and fluffiest looking of all hamsters, chibi app mascot, clean flat vector illustration, bold black outlines, round chubby body, big round black eyes with small white highlight dot, pink rosy cheeks, sitting pose facing front, white background, no texture, no sketch, no shadow, same proportions and style as reference
```

### hamster_robo.svg (로보로브스키)
```
cute chubby Roborovski hamster, smallest hamster species, sandy golden-brown fur on back, pure white belly, distinctive white eyebrow spots above each eye (key feature), no dorsal stripe, very round tiny compact body, short small rounded ears, warm sandy and white color scheme, chibi app mascot, clean flat vector illustration, bold black outlines, round chubby body, big round black eyes with small white highlight dot, pink rosy cheeks, sitting pose facing front, white background, no texture, no sketch, no shadow, same proportions and style as reference
```

---

## 체크리스트 (생성 후 확인)

- [ ] 5종 모두 비슷한 크기/비율
- [ ] 외곽선 굵기가 동일한 느낌
- [ ] 앉은 자세, 정면 포즈 통일
- [ ] 배경 흰색 (투명 아님)
- [ ] SVG 포맷으로 다운로드
- [ ] 파일을 `apps/mobile/assets/hamsters/` 에 저장
- [ ] 저장 후 `npm run normalize-hamsters` 실행
