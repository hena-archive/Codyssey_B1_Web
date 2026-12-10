/* =====================================================
   Portfolio JavaScript
   Before publishing, replace GITHUB_USERNAME below.
===================================================== */

const GITHUB_USERNAME = "hena-archive";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;

// DOM 트리를 완성했을 때 발생
document.addEventListener("DOMContentLoaded", () => {
  // 테마 초기화
  initTheme();
  initNavigation();
  initScroll();
  initRevealAnimation();
  initContactForm();
  initGithubProjects();
  setCurrentYear();
});

// 테마 초기화 함수
function initTheme() {
  const themeButton = document.querySelector("#themeButton");
  
  // 문자열 또는 null 반환
  const savedTheme = localStorage.getItem("portfolio-theme");

  // 컴퓨터 다크 모드 선호도 확인
  const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  themeButton.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.textContent = theme === "dark" ? "☀" : "☾";
    themeButton.setAttribute(
      "aria-label",
      theme === "dark" ? "라이트모드로 전환" : "다크모드로 전환"
    );
  }
}

// 네비게이션 초기화
function initNavigation() {
  const menuButton = document.querySelector("#menuButton");
  const navMenu = document.querySelector("#navMenu");
  const navLinks = navMenu.querySelectorAll("a");

  function closeMenu() {
    navMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "메뉴 닫기" : "메뉴 열기"
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}

/* ------------------------------
   3. Scroll header and back-to-top
------------------------------ */
function initScroll() {
  const header = document.querySelector("#header");
  const scrollTopButton = document.querySelector("#scrollTopButton");

  function updateScrollUI() {
    const hasScrolled = window.scrollY > 40;

    header.classList.toggle("scrolled", hasScrolled);
    scrollTopButton.classList.toggle("visible", window.scrollY > 350);
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ------------------------------
   4. Reveal animation
------------------------------ */
function initRevealAnimation() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

/* ------------------------------
   5. Contact form validation
   This validates locally; it does not send an email.
------------------------------ */
function initContactForm() {
  const form = document.querySelector("#contactForm");
  const formMessage = document.querySelector("#formMessage");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      formMessage.textContent = "입력 내용을 확인해 주세요.";
      return;
    }

    const name = document.querySelector("#name").value.trim();
    formMessage.textContent =
      `${name}님, 입력이 정상적으로 확인되었습니다. 실제 전송 기능은 연결되어 있지 않습니다.`;

    form.reset();
  });
}

/* ------------------------------
   6. GitHub API
   loading -> success / empty / error
------------------------------ */
async function initGithubProjects() {
  const repositoryList = document.querySelector("#repositoryList");
  const status = document.querySelector("#repositoryStatus");
  const githubProfileLink = document.querySelector("#githubProfileLink");

  if (GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    status.textContent =
      "js/main.js에서 GITHUB_USERNAME을 본인의 GitHub 아이디로 변경해 주세요.";
    githubProfileLink.href = "https://github.com/";
    return;
  }

  githubProfileLink.href = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  status.textContent = "GitHub 프로젝트를 불러오는 중입니다.";

  try {
    const response = await fetch(GITHUB_API_URL);

    console

    if (!response.ok) {
      throw new Error(`GitHub API 오류: ${response.status}`);
    }

    const repositories = await response.json();
    console.log(repositories)
    if (!Array.isArray(repositories) || repositories.length === 0) {
      status.textContent = "공개된 저장소가 없습니다.";
      repositoryList.replaceChildren(createEmptyState("표시할 프로젝트가 없습니다."));
      return;
    }

    // const fragment = document.createDocumentFragment();
    
    // repositories
    //   .filter((repo) => !repo.fork)
    //   .slice(0, 6)
    //   .forEach((repo) => {
    //     fragment.appendChild(createRepositoryCard(repo));
    //   });

    //   console.log("qwer", fragment.childElementCount)
    
    const cards = repositories
      .filter((repo) => !repo.fork)
      .slice(0, 6)
      .map((repo) => createRepositoryCard(repo));

    const fragment = document.createDocumentFragment();

    fragment.append(...cards);


    if (fragment.childElementCount === 0) {
      status.textContent = "표시할 원본 저장소가 없습니다.";
      repositoryList.replaceChildren(createEmptyState("표시할 프로젝트가 없습니다."));
      return;
    }

    status.textContent = `공개 저장소 ${fragment.childElementCount}개를 불러왔습니다.`;
    repositoryList.replaceChildren(fragment);
  } catch (error) {
    console.error(error);
    status.textContent =
      "프로젝트를 불러오지 못했습니다. 네트워크 또는 GitHub API 상태를 확인해 주세요.";
    repositoryList.replaceChildren(
      createEmptyState("잠시 후 다시 방문해 주세요.")
    );
  }
}

function createRepositoryCard(repo) {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = repo.name || "이름 없는 저장소";

  const description = document.createElement("p");
  description.textContent = repo.description || "프로젝트 설명이 등록되지 않았습니다.";

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const language = document.createElement("span");
  language.textContent = repo.language || "언어 미지정";

  const stars = document.createElement("span");
  stars.textContent = `★ ${repo.stargazers_count ?? 0}`;

  meta.append(language, stars);

  const link = document.createElement("a");
  link.className = "project-link";
  link.textContent = "GitHub에서 보기 →";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  card.append(title, description, meta, link);
  return card;
}

function createEmptyState(message) {
  const empty = document.createElement("p");
  empty.className = "empty-state";
  empty.textContent = message;
  return empty;
}

/* ------------------------------
   7. Footer year
------------------------------ */
function setCurrentYear() {
  document.querySelector("#currentYear").textContent =
    new Date().getFullYear();
}