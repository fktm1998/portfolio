export const flipAnimation = () => {
  const $flipAnimationEls = document.querySelectorAll(".js-flip-animation");
  const ACTIVE_CLASS = "is-flipped";

  $flipAnimationEls.forEach((el) => {
    el.addEventListener("click", () => {
      el.classList.toggle("is-flipped");
    });
  });
};