export const nav = () => {
  const $nav = document.querySelector("#js-nav");
  const $navTrigger = document.querySelector("#js-nav-trigger");
  const $navLink = document.querySelectorAll(".nav-link");
  const ACTIVE_CLASS = "is-active";

  const toggleNav = () => {
    $nav.classList.toggle(ACTIVE_CLASS);
    $navTrigger.classList.toggle(ACTIVE_CLASS);
  };

  const closeNav = () => {
    $nav.classList.remove(ACTIVE_CLASS);
    $navTrigger.classList.remove(ACTIVE_CLASS);
  };

  $navTrigger.addEventListener("click", toggleNav);

  $navLink.forEach(link => {
    link.addEventListener("click", closeNav);
  });
};
