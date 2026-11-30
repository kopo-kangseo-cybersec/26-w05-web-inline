document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelector(".nav-links");

  // 모바일 햄버거 버튼 생성
  const toggleBtn = document.createElement("button");
  toggleBtn.classList.add("menu-toggle");
  toggleBtn.innerHTML = "☰";
  nav.insertBefore(toggleBtn, navLinks);

  // 토글 클릭 이벤트
  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});