# 2. HTML 기초 및 시맨틱 마크업

## Todo List
---
- [ ] HTML 문서 구조
- [ ] 태그
- [ ] 시맨틱 태그
- [ ] DOM 트리

0. HTML이란 무엇인가?
HTML(HyperText Markup Language)은 웹 페이지의 구조와 콘텐츠를 정의하는 마크업 언어

웹 개발에서 HTML, CSS, JavaScript는 각각 역할이 달라.
- ![웹 구성 요소](web_구성요소.png)
```HTML
<button>다크 모드</button>
```

```CSS
button {
    background-color: black;
    color: white;
}
```

```
const button = document.querySelector("button");

button.addEventListener("click", () => {
    console.log("버튼 클릭!");
});
```

## 1. HTML 문서의 기본 구조
```HTML
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>

    <link rel="stylesheet" href="./css/style.css">
    <script src="./js/main.js" defer></script>
</head>
<body>
    <h1>My Portfolio</h1>
</body>
</html>
```

| 요소 -> 태그가 맞아보임 | 역할 |
| :--- | :--- |
| DOCTYPE | HTML 문서 유형 선언 |
| html | HTML 문서의 최상위 요소 |
| head | 문서의 메타데이터 |
| body | 실제 화면에 표시할 콘텐츠 |
| meta | 문자 인코딩, 화면 설정 등 |
| title | 브라우저 탭에 표시되는 제목 |

### HTML 태그 Vs HTML 요소 (주의)
```HTML
<h1>Hello World</h1>
```
- 시작 태그: `<h1>`
- 콘텐츠: `Hello World`
- 종료 태그: `</h1>`
- 요소: 위 전체 구조


## 3. 시맨틱 태그(Semantic HTML)
- 시맨틱(Semantic)은 의미론이라는 뜻
- 즉, 시맨틱 태그는 태그 자체가 콘텐츠의 의미와 역할을 설명하는 HTML 요소를 의미
- 시맨틱 태그를 사용하면 브라우저, 검색 엔진, 스크린 리더 등이 문서의 구조와 역할을 더 잘 이해할 수 있어.
    <details>
    <summary>왜 기계가 더 잘 읽어?</summary>

    ```bash
    <div>로도 화면에 똑같이 보이게 꾸밀 수는 있지만, 시맨틱 태그는 '보이는 모양'이 아니라 '데이터의 의미와 역할'을 기계에 전달하기 때문에 브라우저·검색 엔진·스크린 리더 모두가 문서를 훨씬 정확하게 다룰 수 있게 됩니다.
    ```
    </details>

### 일반적인 div 사용
---

<details>
<summary>일반적인 div 사용</summary>

```HTML
<div>
    <div>My Portfolio</div>
    <div>About</div>
    <div>Projects</div>
</div>
```
</details>

### 시맨틱 태그 사용
---

<details>
<summary>시맨틱 태그 사용</summary>

```HTML
<header>
    <h1>My Portfolio</h1>

    <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
    </nav>
</header>
```
</details>


## 4. DOM (Document Object Model)
브라우저는 HTML을 읽고 이를 DOM이라는 객체 트리 형태로 구성
1. HTML은 문서의 마크업이다.
2. DOM은 브라우저가 HTML 문서를 객체 트리로 표현한 것이다.
3. JavaScript는 DOM API를 이용해 요소를 선택하고 변경할 수 있다.있어.


<details>
<summary>HTML 코드</summary>

```HTML
<body>
    <h1>Portfolio</h1>

    <section>
        <h2>About Me</h2>
        <p>Hello!</p>
    </section>
</body>
```
</details>

<details>
<summary>DOM 형태</summary>

```
document
 └── html
      ├── head
      └── body
           ├── h1
           │    └── "Portfolio"
           └── section
                ├── h2
                │    └── "About Me"
                └── p
                     └── "Hello!"
```
</details>
