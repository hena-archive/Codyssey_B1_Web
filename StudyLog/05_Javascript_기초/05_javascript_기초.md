# 5. JavaScript 기초 및 ES6+
## 0. JavaScript란?
웹 개발에서 HTML, CSS, JavaScript는 각각 역할이 달라.

사용자의 행동에 따라 어떤 일이 발생할지 정의
버튼 클릭, 메뉴 열기, 다크모드 전환, 데이터 요청

1. HTML: 다크모드 버튼을 만든다.
2. CSS: 다크모드일 때 적용할 색상을 정의한다.
3. JavaScript: 버튼을 클릭하면 다크모드 상태로 변경한다.
즉, JavaScript는 HTML과 CSS를 연결해서 실제 동작을 만들어 주는 역할을 해.
## 1. JavaScript 파일 실행하기
현재 프로젝트 구조
```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
```


index.html에 다음 코드가 있어야 해.
```
<script src="js/main.js" defer></script>
```

여기서 중요한 것은 `defer`

브라우저가 HTML을 읽을 때 JavaScript 파일을 어떻게 처리할지 결정하는 속성이야.
- defer 없음: 일반적인 외부 스크립트는 HTML 파싱을 멈추고 실행할 수 있어.
- defer 있음: HTML 파싱과 스크립트 다운로드를 병렬로 진행하고, HTML 파싱이 끝난 후 스크립트를 실행해.

따라서 defer를 사용하면 JavaScript가 HTML 요소를 찾을 때 해당 요소가 아직 만들어지지 않은 문제를 줄일 수 있어.


<details>
<summary>왜 defer를 쓰라고 할까?</summary>

1. DOM 요소를 안전하게 잡기 위해: HTML 위쪽(<head>)에 스크립트를 두어도, defer가 있으면 HTML 문서 전체가 읽힌 뒤 스크립트가 실행됩니다. 버튼이나 입력창 같은 요소를 찾다 null이 뜨는 실수를 줄여줍니다.

2. 화면 로딩이 멈추는 걸 막기 위해: 스크립트를 내려받는 동안 HTML 분석(파싱)을 멈추지 않고 함께 진행합니다.

3. 여러 파일의 실행 순서를 지키기 위해: a.js, b.js처럼 순서대로 적어 두면 다운로드가 먼저 끝난 쪽이 있더라도 적힌 순서대로 실행됩니다.
</details>


## 2. 변수: const와 let
JavaScript에서는 주로 const와 let을 사용
```
const name = "Hena";
let age = 25;

age = 26;
```

| 구분 | 스코프 | 재선언 | 재할당 | 호이스팅 | 권장 여부 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `var` | 함수 스코프 | 가능 | 가능 | 선언 끌어올림 + `undefined` 초기화 | 사용 지양 (레거시) |
| `let` | 블록 스코프 (`{}`) | 불가능 | 가능 | 선언 끌어올림 + TDZ (초기화 전 접근 에러) | 값 변경 필요 시 사용 |
| `const` | 블록 스코프 (`{}`) | 불가능 | 불가능 | 선언 끌어올림 + TDZ (초기화 전 접근 에러) | 기본 사용 권장 |

- 기본 원칙은 const를 먼저 사용하고, 값이 변경되어야 할 때만 let을 사용하는 것이야.
- 참고로 const로 객체나 배열을 선언해도 내부 데이터는 변경할 수 있어.

```
const skills = ["HTML", "CSS"];

skills.push("JavaScript"); // 가능

// skills = ["JavaScript"]; // 불가능
```

## 3. 자료형(Data Type)
- JavaScript에서 사용하는 대표적인 자료형이야.

| 자료형 | 의미 | 예시 |
| :--- | :--- | :--- |
| `String` | 문자열 | `"Hello"` |
| `Number` | 숫자 | `100`, `3.14` |
| `Boolean` | 참/거짓 | `true`, `false` |
| `Undefined` | 값이 할당되지 않음 | `undefined` |
| `Null` | 의도적으로 비어 있음 | `null` |
| `Object` | 객체 | `{ name: "Hena" }` |
| `Array` | 배열 | `["HTML", "CSS"]` |

자료형을 확인할 때는 `typeof`를 사용해.

```
const name = "Hena";
const age = 25;
const isDeveloper = true;

console.log(typeof name);        // string
console.log(typeof age);         // number
console.log(typeof isDeveloper); // boolean

주의할 점은 다음과 같아.
console.log(typeof null); // "object"
```

이것은 JavaScript의 오래된 언어 설계상 동작이야. null이 실제로 객체라는 뜻은 아니야.

## 4. 연산자
연산자는 데이터를 계산하거나 비교할 때 사용

산술 연산자
---
| 연산자 | 의미 | 예시 (`a = 10`, `b = 3`) | 결과 |
| :--- | :--- | :--- | :--- |
| `+` | 덧셈 | `a + b` | `13` |
| `-` | 뺄셈 | `a - b` | `7` |
| `*` | 곱셈 | `a * b` | `30` |
| `/` | 나눗셈 | `a / b` | `3.333...` |
| `%` | 나머지 | `a % b` | `1` |
```
const a = 10;
const b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.333...
console.log(a % b); // 1
```

비교 연산자
---
| 연산자 | 의미 | 예시 | 결과 |
| :--- | :--- | :--- | :--- |
| `>` | 초과 | `10 > 5` | `true` |
| `<` | 미만 | `10 < 5` | `false` |
| `==` | 동등 비교 (타입 변환 후 비교) | `10 == "10"` | `true` |
| `!=` | 부등 비교 (타입 변환 후 비교) | `10 != "5"` | `true` |
| `===` | 일치 비교 (값과 타입 모두 비교) | `10 === "10"` | `false` |
| `!==` | 불일치 비교 (값 또는 타입이 다름) | `10 !== "10"` | `true` |

```
console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 === 10); // true
console.log(10 !== 5);  // true
```

여기서 중요한 것은 `==와 ===의 차이`야.
| 구분 | 타입 변환 | 비교 대상 | `10`과 `"10"` 비교 결과 |
| :--- | :--- | :--- | :--- |
| `==` | 수행함 | 변환된 값 | `true` |
| `===` | 수행하지 않음 | 타입과 값 모두 | `false` |

```
console.log(10 == "10");  // true
console.log(10 === "10"); // false
```

`==`는 비교 과정에서 자료형을 변환할 수 있지만, `===`는 자료형까지 엄격하게 비교해.

실무에서는 특별한 이유가 없다면 ===와 !==를 사용하는 습관을 들이는 게 좋아.
- 보통

## 6. 조건문과 반복문

### 1. if / else
---
조건에 따라 다른 코드를 실행할 때 사용해.

```javascript
const age = 20;

if (age >= 20) {
    console.log("성인입니다.");
} else {
    console.log("미성년자입니다.");
}
```

### 2. 반복문
---
같은 작업을 여러 번 수행할 때 사용해.
```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}

실행 결과는 다음과 같아.
0
1
2
3
4
```


배열의 요소를 하나씩 확인할 때도 사용할 수 있어.
```javascript
const skills = ["HTML", "CSS", "JavaScript"];

for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
}
```

## 7. 함수(Function)
함수는 특정 작업을 수행하는 코드의 묶음이야.

예를 들어 인사하는 기능을 만들어 보자.
```javascript
function greeting() {
    console.log("안녕하세요!");
}

greeting();
```
### 일반 함수
---
함수는 매개변수와 반환값을 가질 수 있어.

```javascript
function add(a, b) {
    return a + b;
}

const result = add(10, 20);

console.log(result); // 30
```
- a, b: 매개변수
- 10, 20: 인수
- return: 함수의 결과 반환

### 화살표 함수(Arrow Function)
---
`ES6에서 도입된 함수 표현 방식`이야.
```javascript
const add = (a, b) => {
    return a + b;
};
```

한 줄로 반환하는 경우에는 더 간결하게 작성할 수 있어.
```javascript
const add = (a, b) => a + b;
```

## 8. 배열(Array)과 객체(Object)

### 1. 배열
---
여러 데이터를 하나의 변수에 저장할 수 있어.
배열의 인덱스는 0부터 시작한다는 점을 기억해.
```javascript
const skills = ["HTML", "CSS", "JavaScript"];

console.log(skills[0]); // HTML
console.log(skills[1]); // CSS
console.log(skills.length); // 3
```



대표적인 배열 메서드도 알아보자.

| 메서드 | 역할 | 원본 배열 변경 |
| :--- | :--- | :--- |
| `push()` | 마지막에 추가 | 변경 |
| `pop()` | 마지막 요소 제거 | 변경 |
| `map()` | 각 요소를 변환해 새 배열 반환 | 변경하지 않음 |
| `filter()` | 조건에 맞는 요소만 새 배열로 반환 | 변경하지 않음 |
| `forEach()` | 각 요소에 대해 작업 수행 | 메서드 자체는 새 배열을 반환하지 않음 |


```javascript
const numbers = [1, 2, 3, 4, 5];

// 각 요소를 2배로 변환
const doubled = numbers.map(number => number * 2);

console.log(doubled);
// [2, 4, 6, 8, 10]

// 짝수만 추출
const evenNumbers = numbers.filter(number => number % 2 === 0);

console.log(evenNumbers);
// [2, 4]

// 각 요소 출력
numbers.forEach(number => {
    console.log(number);
});
```

특히 map()과 filter()는 나중에 GitHub API로 가져온 저장소 데이터를 화면에 표시할 때 유용해.

### 2. 객체
---
객체는 관련된 데이터를 하나로 묶을 때 사용해.

```javascript
const developer = {
    name: "Hena",
    age: 25,
    job: "Server Developer"
};

console.log(developer.name);
console.log(developer.age);
```

객체는 `key : value` 형태로 데이터를 저장해.

실제 프로젝트에서는 GitHub 저장소 하나를 다음과 같은 객체로 표현할 수 있어.
```javascript
const repository = {
    name: "portfolio",
    description: "My portfolio website",
    url: "https://github.com/example/portfolio",
    language: "JavaScript"
};
```


이처럼 객체 하나가 저장소 하나의 정보를 담고, 배열에 여러 객체를 담으면 여러 저장소를 관리할 수 있어.
- repositories 배열 안에 repository 객체들이 들어 있는 구조
```javascript
const repositories = [
    {
        name: "portfolio",
        language: "JavaScript"
    },
    {
        name: "algorithm",
        language: "Python"
    },
    {
        name: "database",
        language: "SQL"
    }
];
```

## 9. ES6+에서 자주 사용하는 문법

### 1. 템플릿 리터럴
---
문자열 안에 변수를 쉽게 넣을 수 있어.

기존 방식:
```javascript
const name = "Hena";

const message = "Hello, " + name + "!";
```

템플릿 리터럴:
```javascript
const name = "Hena";

const message = `Hello, ${name}!`;
```

백틱()을 사용하고 $` 안에 변수를 넣으면 돼.

### 2. 구조 분해 할당
---
객체나 배열의 값을 간단하게 꺼낼 수 있어.

객체:
```javascript
const developer = {
    name: "Hena",
    age: 25
};

const { name, age } = developer;

console.log(name);
console.log(age);
```

배열:
```javascript
const skills = ["HTML", "CSS", "JavaScript"];

const [first, second, third] = skills;

console.log(first);  // HTML
console.log(second); // CSS
console.log(third);  // JavaScript
```

### 3. 스프레드 문법
---
배열이나 객체의 내용을 펼쳐서 사용할 수 있어.
```javascript
const oldSkills = ["HTML", "CSS"];

const newSkills = [...oldSkills, "JavaScript"];

console.log(newSkills);
// ["HTML", "CSS", "JavaScript"]
```

## 10. 실습: JavaScript 기초 종합


js/main.js 파일에 다음 코드를 작성해.
```javascript
const developer = {
    name: "Hena",
    role: "Server Developer",
    skills: ["HTML", "CSS", "JavaScript"]
};

function introduce(developer) {
    const { name, role, skills } = developer;

    console.log(`안녕하세요. $DIL3입니다.`);
    console.log(`저는 $DIL4를 목표로 공부하고 있습니다.`);


skills.forEach(skill => {
console.log(학습 기술: $DIL0);
});
}

introduce(developer);

브라우저에서 개발자 도구를 열고 Console 탭을 확인해 봐.

<box border radius="lg" padding={3} gap={2}>
  **예상 출력 결과**
  ```text
  안녕하세요. Hena입니다.
  저는 Server Developer를 목표로 공부하고 있습니다.
  학습 기술: HTML
  학습 기술: CSS
  학습 기술: JavaScript


</box>
```
