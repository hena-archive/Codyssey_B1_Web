# 6. DOM과 이벤트(Event) 처리

이제 그 문법을 이용해서 다음 기능을 구현할 수 있게 될 거야.
- 햄버거 메뉴 클릭 시 메뉴 열기/닫기
- 다크모드 버튼 클릭 시 테마 변경
- 네비게이션 클릭 시 해당 섹션으로 이동
- 버튼 클릭 시 특정 요소의 내용 변경
- 사용자가 입력한 값 검증하기
이번 단계에서 가장 중요한 개념은 DOM, 이벤트, 상태(State), 렌더링(Rendering) 이야.
## 0. DOM이란?
DOM(Document Object Model)은 브라우저가 HTML 문서를 객체 형태로 표현한 구조야.

예를 들어 다음과 같은 HTML이 있다고 가정해 보자.
```HTML
<body>
    <header>
        <h1>My Portfolio</h1>
    </header>

    <main>
        <button>Click Me</button>
    </main>
</body>
```


브라우저는 HTML을 읽고 다음과 같은 트리 구조로 표현해.
![alt text](dom_tree.png)

## 1. DOM 요소 선택하기
JavaScript가 HTML을 조작하려면 먼저 조작할 요소를 찾아야 해.

가장 많이 사용하는 메서드들을 알아보자.
### 1. getElementById()
---
HTML의 id를 이용해서 요소 하나를 선택해.

```javascript
<h1 id="title">My Portfolio</h1>

const title = document.getElementById("title");
```

### 2. querySelector()
---
CSS 선택자와 같은 문법으로 요소를 선택해.

```javascript
<h1 id="title">My Portfolio</h1>

<p class="description">Welcome!</p>


const title = document.querySelector("#title");
const description = document.querySelector(".description");
```

querySelector()는 조건에 일치하는 첫 번째 요소를 반환해.

### 3. querySelectorAll()
---
조건에 일치하는 모든 요소를 선택해.
```javascript
<ul>
    <li class="skill">HTML</li>
    <li class="skill">CSS</li>
    <li class="skill">JavaScript</li>
</ul>


const skills = document.querySelectorAll(".skill");

console.log(skills);
```

| 메서드 | 반환 대상 | 특징 |
| :--- | :--- | :--- |
| `getElementById()` | 해당 ID의 요소 | ID는 문서에서 유일한 것이 원칙이며 단일 요소(또는 `null`) 반환 |
| `querySelector()` | 첫 번째 일치 요소 | CSS 선택자 문법 사용, 일치하는 첫 번째 요소(또는 `null`) 반환 |
| `querySelectorAll()` | 모든 일치 요소의 `NodeList` | CSS 선택자 문법 사용, 일치하는 모든 요소를 담은 정적 `NodeList` 반환 |

실무에서는 querySelector()와 querySelectorAll()을 자주 사용해.
## 2. DOM 요소의 내용과 속성 변경하기
요소를 선택했다면 이제 내용을 변경할 수 있어.
### 1. textContent
---
요소 내부의 텍스트를 변경할 때 사용해.
```javascript
<h1 id="title">Hello</h1>


const title = document.querySelector("#title");

title.textContent = "Welcome to My Portfolio";
```

화면에 표시되는 제목이 변경돼.
### 2. innerHTML
---
요소 내부의 HTML을 변경할 때 사용해.
```javascript
const container = document.querySelector("#container");

container.innerHTML = `
    <h2>My Projects</h2>
    <p>These are my projects.</p>
`;
```

innerHTML은 HTML 태그까지 해석한다는 차이가 있어.

단, 외부에서 받은 데이터를 검증 없이 innerHTML에 넣으면 XSS 같은 보안 문제가 발생할 수 있어. 사용자 입력이나 외부 데이터는 기본적으로 textContent를 사용하는 습관을 들이자.
### 3. 속성 변경하기
---
HTML 요소의 속성도 변경할 수 있어.
```javascript
<img id="profile" src="images/profile.png" alt="프로필 사진">


const profile = document.querySelector("#profile");

profile.setAttribute("src", "images/new-profile.png");
profile.setAttribute("alt", "새로운 프로필 사진");


속성을 가져오려면 getAttribute()를 사용해.
console.log(profile.getAttribute("src"));
```

### 4. CSS 클래스 조작하기
---
실제 프로젝트에서는 JavaScript로 CSS 속성을 일일이 변경하기보다 클래스를 변경하는 방식을 많이 사용해.

예를 들어 다음과 같은 CSS가 있다고 해보자.
```css
.hidden {
    display: none;
}

.active {
    color: blue;
}
```

HTML:
```html
<p id="message">Hello!</p>
```

JavaScript:
```javascript
const message = document.querySelector("#message");

message.classList.add("active");
message.classList.remove("active");
message.classList.toggle("active");
```

메서드	역할
add()	클래스 추가
remove()	클래스 제거
toggle()	있으면 제거, 없으면 추가
contains()	클래스 존재 여부 확인

특히 toggle()은 햄버거 메뉴와 다크모드를 만들 때 유용해.
## 5. 이벤트(Event)란?
이벤트는 브라우저에서 발생하는 특정 사건이야.

예를 들어 다음과 같은 행동이 이벤트가 될 수 있어.
- 마우스 클릭
- 키보드 입력
- 마우스 이동
- 스크롤
- 폼 제출
- 페이지 로딩
JavaScript는 이러한 이벤트가 발생했을 때 특정 함수를 실행하도록 만들 수 있어.

### 1. addEventListener()
이벤트를 처리할 때 가장 기본적으로 사용하는 메서드야.
<button id="myButton">Click Me</button>

```javascript
const button = document.querySelector("#myButton");

button.addEventListener("click", () => {
    console.log("버튼을 클릭했습니다!");
});
```

동작 순서는 다음과 같아.
1. 사용자가 버튼 클릭

2. click 이벤트 발생

3. addEventListener가 이벤트 감지

4. 등록된 함수 실행
- console.log("버튼을 클릭했습니다!")


### 2. 자주 사용하는 이벤트
| 이벤트 | 발생 시점 |
| :--- | :--- |
| `click` | 요소를 클릭했을 때 |
| `input` | 입력값이 변경될 때 |
| `change` | 입력값 변경이 확정될 때 등 |
| `submit` | 폼이 제출될 때 |
| `keydown` | 키보드를 눌렀을 때 |
| `scroll` | 스크롤할 때 |
| `DOMContentLoaded` | HTML 문서 파싱이 끝났을 때 |

이벤트를 등록할 때는 다음 형태를 기억하면 돼.
```javascript
element.addEventListener("이벤트 이름", 실행할 함수);
```


## 6. 이벤트 객체(Event Object)
이벤트가 발생하면 브라우저는 이벤트에 대한 정보를 함수에 전달해.

이 정보를 이벤트 객체라고 해.
```javascript
const button = document.querySelector("#myButton");

button.addEventListener("click", (event) => {
    console.log(event);
});
```


여기서 event는 이벤트 객체를 전달받는 매개변수야.

대표적인 속성은 다음과 같아.
| 속성 / 메서드 | 의미 |
| :--- | :--- |
| `event.target` | 실제 이벤트가 발생한 요소 |
| `event.currentTarget` | 이벤트 리스너가 등록된 요소 |
| `event.type` | 이벤트 종류 |
| `event.preventDefault()` | 브라우저의 기본 동작 방지 |

예를 들어 폼 제출을 생각해 보자.

HTML:
```html
<form id="contactForm">
    <input type="text" placeholder="이름">
    <button type="submit">보내기</button>
</form>
```

JavaScript:
```javascript
const form = document.querySelector("#contactForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log("폼 제출 이벤트 발생!");
});
```

preventDefault()가 없다면 브라우저는 폼 제출의 기본 동작을 수행할 수 있어. 이 예제에서는 기본 제출 동작을 막고 JavaScript로 처리하는 거야.

## 7. 상태(State)와 렌더링(Rendering)
상태(State) 는 현재 웹페이지가 가지고 있는 데이터를 의미해.

예를 들어 햄버거 메뉴의 상태는 다음과 같아.
```
let isMenuOpen = false;
```

- false: 메뉴가 닫혀 있음
- true: 메뉴가 열려 있음
이 상태에 따라서 화면을 변경하는 작업을 렌더링이라고 생각하면 돼.
실제 동작 예제
HTML:
```
<button id="menuButton">메뉴 열기</button>

<nav id="navigation" class="hidden">
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
</nav>
```

CSS:
```css
.hidden {
    display: none;
}
```

JavaScript:
```JavaScript
const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");

let isMenuOpen = false;

menuButton.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
        navigation.classList.remove("hidden");
        menuButton.textContent = "메뉴 닫기";
    } else {
        navigation.classList.add("hidden");
        menuButton.textContent = "메뉴 열기";
    }
});
```

여기서 중요한 부분은 다음 코드야.
```
isMenuOpen = !isMenuOpen;
```


버튼을 클릭할 때마다 상태가 반전되는 거지.
이벤트 → 상태 → 렌더링
이벤트(Event)

사용자가 메뉴 버튼 클릭

상태(State)

isMenuOpen = !isMenuOpen

렌더링(Rendering)

상태에 따라 메뉴를 표시하거나 숨김


이 패턴은 앞으로 만들 기능 대부분에 적용돼.
- 다크모드: 테마 상태 변경 → 색상 변경
- 햄버거 메뉴: 메뉴 상태 변경 → 메뉴 표시 변경
- GitHub 저장소: 데이터 상태 변경 → 저장소 카드 생성
- 폼: 입력 상태 변경 → 유효성 검사 결과 표시

## 8. 이벤트 전파(Event Propagation)
이벤트는 DOM 트리를 따라 전파될 수 있어.

대표적으로 버블링(Bubbling)이 있어.

예를 들어 다음 HTML을 보자.
```html
<div id="parent">
    <button id="child">클릭</button>
</div>
```


버튼을 클릭하면 기본적으로 다음 순서로 이벤트가 전파돼.
![alt text](event.png)



코드로 확인해 보자.
```
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

parent.addEventListener("click", () => {
    console.log("부모 클릭");
});

child.addEventListener("click", () => {
    console.log("자식 클릭");
});
```


이벤트 전파를 중단하고 싶다면 stopPropagation()을 사용할 수 있어.
```javascript
child.addEventListener("click", (event) => {
    event.stopPropagation();

    console.log("자식 클릭");
});
```
- 다만 이벤트 전파를 무조건 막는 것은 좋은 습관이 아니야. 이벤트 위임 등 유용한 패턴도 있기 때문이야.

## 9. 실습: 다크모드 버튼 만들기
이제 배운 개념을 활용해서 실제 포트폴리오 기능을 만들어 보자.
9-1. HTML 작성
index.html의 원하는 위치에 버튼을 추가해.
<button id="themeButton">
    다크모드 전환
</button>


9-2. CSS 작성
css/style.css에 다음 코드를 추가해.
body {
    background-color: white;
    color: black;
}

body.dark {
    background-color: #121212;
    color: white;
}


9-3. JavaScript 작성
js/main.js에 다음 코드를 추가해.
const themeButton = document.querySelector("#themeButton");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


이제 버튼을 클릭하면 body에 dark 클래스가 추가되거나 제거돼.