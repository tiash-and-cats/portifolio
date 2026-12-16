customElements.define("kind-consideration", class extends HTMLElement {
  connectedCallback() {
    const phrases = [
      "kind consideration",
      "elevated viewing experience",
      "convenience",
      "ease of review",
      "viewing pleasure",
      "perusal",
      "inspection",
      "careful evaluation",
      "assessment",
      "professional scrutiny",
      "amusement",
      "entertainment",
      "enjoyment",
      "academic interest",
      "curiosity",
      "edification",
      "approval",
      "architectural analysis",
      "open-source appreciation"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const phrase = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;

        this.textContent = phrase.slice(0, charIndex);

        if (charIndex >= phrase.length) {
          deleting = true;
          setTimeout(tick, 1500);
          return;
        }
      } else {
        charIndex--;

        this.textContent = phrase.slice(0, charIndex);

        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(tick, (deleting ? 40 : 80) * (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 2 : 1));
    };

    tick();
  }
});

customElements.define("my-age", class extends HTMLElement {
  connectedCallback() {
    const birthDate = new Date("2014-09-22T08:20:00+06:00");
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const hasHadBirthdayThisYear =
      today.getMonth() > birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
       today.getDate() >= birthDate.getDate());

    if (!hasHadBirthdayThisYear) {
      age--;
    }
    
    this.textContent = age;
  }
});