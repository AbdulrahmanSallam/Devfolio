import { Counter } from "./counters.js";

export class Utils {
  constructor() {
    this.initializeOwlCarousel();
    this.initializeTyped();
    this.initializeCounters();
  }

  initializeOwlCarousel() {
    $(document).ready(() => {
      $(".owl-carousel").owlCarousel({
        items: 1,
        loop: true,
        touchDrag: true,
      });
    });
  }

  initializeTyped() {
    new Typed("#typed", {
      strings: ["CEO DevFolio", "Web Developer"],
      typeSpeed: 60,
      loop: true,
      backSpeed: 60,
      smartBackspace: false,
    });
  }

  initializeCounters() {
    new Counter([450, 15, 550, 100], "testmonial", ["counter1", "counter2", "counter3", "counter4"]);
  }
}
