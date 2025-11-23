import { Utils } from "./utils.js";
import { Validation } from "./validation.js";

const utils = new Utils();
const goToTopBtn = document.querySelector("#goToTopBtn");
const navbar = document.querySelector("#navbar");
const validation = new Validation();
//* GO TO TOP
goToTopBtn.addEventListener("click", () => {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});

window.addEventListener("scroll", changeNavbar);

function changeNavbar() {
  if (window.scrollY > navbar.offsetHeight) {
    navbar.classList.remove("defaultNav");
    navbar.classList.add("secondNav");
    goToTopBtn.classList.remove("d-none");
  } else {
    navbar.classList.add("defaultNav");
    navbar.classList.remove("secondNav");
    goToTopBtn.classList.add("d-none");
  }
}

