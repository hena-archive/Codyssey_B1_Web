# 3. CSS 기초 및 레이아웃

## Todo List
---
- [ ] 선택자
- [ ] 박스 모델
- [ ] Flexbox
- [ ] Grid
- [ ] CSS 변수

## 0. CSS란 무엇인가?
CSS(Cascading Style Sheets)는 HTML 요소의 시각적인 표현을 담당하는 스타일시트 언어
CSS를 적용하지 않으면 브라우저의 기본 스타일로 표시

HTML이 웹 페이지의 구조를 정의한다면 CSS는 그 구조를 어떻게 보여줄지 결정해.

```css
선택자 {
    속성: 값;
}
```


## 1. CSS 선택자(Selector)
선택자는 어떤 HTML 요소에 스타일을 적용할지 결정해.

대표적으로 다음 선택자들을 알아야 해.

### 기본 선택자
---
| 선택자 | 의미 | 예시 |
| :--- | :--- | :--- |
| 요소 선택자 | 태그 이름으로 선택 | p |
| 클래스 선택자 | class 속성으로 선택 | .container |
| ID 선택자 | id 속성으로 선택 | #hero |
| 전체 선택자 | 모든 요소 선택 | * |


```HTML
<h1 id="title">Portfolio</h1>

<p class="description">Developer</p>
<p class="description">Welcome!</p>
```

<details>
<summary>요소 선택자 사용</summary>

```css
h1 {
    color: blue;
}
```
</details>

<details>
<summary>클래스 선택자 사용</summary>

```css
.description {
    color: gray;
}
```
</details>

<details>
<summary>ID 선택자 사용</summary>

```css
#title {
    font-size: 40px;
}
```
</details>

<details>
<summary>전체 선택자 사용</summary>

```css
* {
    box-sizing: border-box;
}
```
</details>


여기서 중요한 것은 `class와 id의 차이`
- id: 문서에서 특정 요소를 식별할 때 사용한다.
- class: 여러 요소에 공통 스타일을 적용할 때 사용한다.
실제 CSS 작업에서는 클래스를 가장 많이 사용!!!

### 복합 선택자
---

#### 1. 복합 선택자 종류
| 선택자 이름 | 기호 | 작성 예시 | 선택 대상 (설명) |
| :--- | :---: | :--- | :--- |
| **일치 선택자** | (없음) | `span.orange` | `span` 태그이면서 **동시에** `orange` 클래스를 가진 요소 |
| **자식 선택자** | `>` | `ul > .orange` | `ul` 요소의 **직계 자식** 중 `orange` 클래스를 가진 요소 |
| **하위(후손) 선택자** | (띄어쓰기) | `div .orange` | `div` 요소 내부에 포함된 **모든 하위(자식, 손자 등)** `.orange` 요소 |
| **인접 형제 선택자** | `+` | `.orange + li` | `.orange` 요소의 바로 다음에 오는 **형제 `li` 요소 1개** |
| **일반 형제 선택자** | `~` | `.orange ~ li` | `.orange` 요소의 다음에 오는 **모든 형제 `li` 요소** |

- 선택자를 조합해서 사용

#### 2. 구분 팁
* **붙여 쓰기 vs 띄어 쓰기:** `div.box`처럼 붙이면 *하나의 요소가 두 조건을 모두 만족*해야 하고, `div .box`처럼 띄우면 *부모-자손 관계*를 의미합니다.
* **방향성:** 형제 선택자(`+`, `~`)는 HTML 구조상 **기준 요소보다 뒤에 나오는 요소**만 선택할 수 있습니다.

#### 3. 참고: 공식 명세(W3C/MDN) 용어 차이
* **일치 선택자:** 한국 웹 강의·교재에서 `span.orange` 형태를 쉽게 부르기 위해 사용하는 통용어입니다.
* **공식 명칭:** W3C 공식 문서에서는 기호 없이 붙여 쓰는 형태를 **Compound Selector(복합 선택자)**, 결합자(`>`, ` `, `+`, `~`)로 연결한 형태를 **Complex Selector(복잡 선택자)**로 구분합니다.



<details>
<summary>일치 선택자 (기호 없음):</summary>

```css
/* 1. 일치 선택자 (기호 없음): span이면서 동시에 active 클래스인 요소 */
span.active {
    font-weight: bold;
}
```
</details>

<details>
<summary>자식 선택자 (>)</summary>

```css
/* 2. 자식 선택자 (>): .container의 바로 아래 자식 p */
.container > p {
    color: blue;
}
```
</details>

<details>
<summary>하위(후손) 선택자 (공백)</summary>

```css
/* 3. 하위(후손) 선택자 (공백): .container 안에 있는 모든 p */
.container p {
    color: red;
}
```
</details>

<details>
<summary>인접 형제 선택자 (+)</summary>

```css
/* 4. 인접 형제 선택자 (+): h2 바로 다음에 오는 p 1개 */
h2 + p {
    background-color: yellow;
}
```
</details>

<details>
<summary>일반 형제 선택자 (~)</summary>

```css
/* 5. 일반 형제 선택자 (~): h2 다음에 오는 모든 형제 p */
h2 ~ p {
    border-bottom: 1px solid gray;
}
```
</details>

## CSS 우선순위(Specificity)
동일한 HTML 요소에 여러 CSS 규칙이 적용되면 어떤 스타일을 적용할지 결정.

이때 사용하는 개념이 명시도(Specificity)야.

단, !important나 cascade layer 등 추가적인 우선순위 규칙도 있어. 지금은 기본적인 명시도부터 이해하면 돼.
![CSS 명시도 우선순위](CSS_Priority.png)

```HTML
<p id="text" class="description">
    Hello
</p>
```

```css
p {
    color: blue;
}

.description {
    color: green;
}

#text {
    color: red;
}
```

궁금증

`id는 여러 개 여도 되는가?` NO

정리
- 여러 요소에 같은 스타일을 적용할 때 → class 선택자 (.box) 사용
- 페이지 내에서 딱 하나뿐인 고유 요소 식별 시 → id 선택자 (#header) 사용

## 4. Box Model (박스 모델)

- 브라우저는 HTML 요소를 기본적으로 사각형 박스로 취급
- 모든 요소는 다음 네 부분으로 구성

| 영역 | 설명 |
| :--- | :--- |
| Content | 실제 콘텐츠 영역 |
| Padding | 콘텐츠와 테두리 사이의 여백 |
| Border | 테두리 |
| Margin | 요소 바깥쪽 여백 |

![Box model](Box_model.png)

```css
.card {
    width: 300px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
}
```

`300 + 20 \times 2 + 5 \times 2 = 350px`

margin까지 포함하면 `요소 사이에 차지하는 공간은 370px`이야.

이런 계산을 매번 하기 번거롭기 때문에 실무에서는 다음 설정을 자주 사용해.
* {
    box-sizing: border-box;
}
- 이렇게 설정하면 지정한 width와 height 안에 padding과 border가 포함돼.

## 5. CSS 레이아웃: Flexbox와 Grid
- 웹사이트의 요소를 어떻게 배치할지 결정하는 기술이거든.

### 1. Flexbox
---
Flexbox는 `1차원 레이아웃 시스템`

즉, 하나의 주축을 기준으로 요소들을 배치해.
- 가로 방향으로 정렬
- 세로 방향으로 정렬
- 요소 사이 간격 조정
- 공간 분배



예제를 살펴보자.
```html
<div class="container">
    <div>Home</div>
    <div>About</div>
    <div>Projects</div>
</div>

.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

주요 속성은 다음과 같아.
| 속성 | 역할 |
| :--- | :--- |
| `display: flex` | Flexbox 활성화 |
| `flex-direction` | 주축 방향 |
| `justify-content` | 주축 정렬 |
| `align-items` | 교차축 정렬 |
| `gap` | 요소 사이 간격 |
| `flex-wrap` | 줄바꿈 허용 |

대표적인 정렬 방식:
- justify-content: center: 주축 가운데 정렬
- justify-content: space-between: 양 끝에 배치
- align-items: center: 교차축 가운데 정렬


### 2. Grid
Grid는 2차원 레이아웃 시스템이야.

행(Row)과 열(Column)을 동시에 제어할 수 있어.



예를 들어 프로젝트 카드들을 배치한다고 생각해 보자.
```HTML
<div class="project-list">
    <article>Project 1</article>
    <article>Project 2</article>
    <article>Project 3</article>
</div>

.project-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

이렇게 하면 3개의 열로 배치할 수 있어.

이번 과제에서 특히 중요한 속성이 있어.
```
grid-template-columns:
    repeat(auto-fit, minmax(280px, 1fr));
```


이 코드는 컨테이너 공간에 맞춰 최소 280px 너비의 카드를 가능한 만큼 배치해.

화면이 좁아지면 자동으로 열의 개수가 줄어들 수 있어.


### 3. Flexbox와 Grid 비교
| 구분 | Flexbox | Grid |
| :--- | :--- | :--- |
| 차원 | 1차원 | 2차원 |
| 기준 | 주축 | 행과 열 |
| 주요 목적 | 요소 정렬 | 전체 레이아웃 |
| 대표 사용처 | 네비게이션 | 프로젝트 카드 |
| CSS | `display: flex` | `display: grid` |

이번 프로젝트에서는 다음처럼 사용하자.
- Header 네비게이션: Flexbox
- About 이미지와 소개: Flexbox 또는 Grid
- Skills 목록: Grid
- Projects 카드: Grid
- Footer 링크: Flexbox

## 6. CSS 변수 (Custom Properties)
이번 과제에서 반드시 사용해야 하는 기능이야.

CSS 변수를 사용하면 색상, 폰트, 간격 등을 한곳에서 관리할 수 있어.

예를 들어 포트폴리오 전체에서 사용하는 주요 색상이 있다고 해보자.
```
:root {
    --primary-color: #2563eb;
    --background-color: #ffffff;
    --text-color: #222222;

    --font-main: Arial, sans-serif;

    --spacing-small: 8px;
    --spacing-medium: 16px;
    --spacing-large: 32px;
}
```

변수를 사용할 때는 var()를 사용해.

```css
body {
    background-color: var(--background-color);
    color: var(--text-color);
    font-family: var(--font-main);
}

button {
    background-color: var(--primary-color);
}
```


다크 모드에서 CSS 변수를 사용하는 이유
이번 과제에는 다크 모드가 있어.

다크 모드를 구현할 때 모든 요소의 색상을 JavaScript로 하나씩 바꾸면 관리하기 어려워져.

대신 CSS 변수 자체를 변경하면 돼.
:root {
    --background-color: #ffffff;
    --text-color: #222222;
}

[data-theme="dark"] {
    --background-color: #121212;
    --text-color: #ffffff;
}

???
data- 접두사: HTML 표준에서 사용자 정의 데이터 속성으로 쓰도록 정해진 형식입니다. data-theme처럼 data- 뒤에 원하는 이름을 붙일 수 있습니다.

[속성="값"] 선택자 문법: CSS에서 특정 속성과 값을 가진 요소를 찾는 규칙입니다.

## 7. Transition과 Hover 효과

먼저 Hover는 마우스를 요소 위에 올렸을 때 적용되는 스타일이야.
```
button:hover {
    background-color: darkblue;
}
```


그런데 색상이 즉시 바뀌면 조금 어색할 수 있어.

이때 transition을 사용해.
```
button {
    background-color: blue;
    transition: background-color 0.3s ease;
}

button:hover {
    background-color: darkblue;
}
```


주요 속성은 다음과 같아.
| 속성 | 의미 |
| :--- | :--- |
| `transition-property` | 변경할 속성 |
| `transition-duration` | 변화에 걸리는 시간 |
| `transition-timing-function` | 변화 속도 형태 |
| `transition-delay` | 변화 시작 전 대기 시간 |

카드에도 적용할 수 있어.
```
.project-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
```

transform: translateY(-5px)는 요소를 위쪽으로 5px 이동시키는 기능이야.


