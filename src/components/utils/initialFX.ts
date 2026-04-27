import gsap from "gsap";
type SplitTextLike = {
  chars: HTMLElement[];
};

function splitToChars(selector: string | string[]): SplitTextLike {
  const elements =
    typeof selector === "string"
      ? (document.querySelectorAll(selector) as NodeListOf<HTMLElement>)
      : selector.flatMap((entry) =>
          Array.from(
            document.querySelectorAll(entry) as NodeListOf<HTMLElement>
          )
        );

  const chars: HTMLElement[] = [];
  elements.forEach((element) => {
    const text = element.textContent ?? "";
    const words = text.trim().split(/\s+/).filter(Boolean);
    const frag = document.createDocumentFragment();
    words.forEach((word, wIndex) => {
      const wordSpan = document.createElement("span");
      wordSpan.style.display = "inline-block";
      word.split("").forEach((char) => {
        const charSpan = document.createElement("span");
        charSpan.style.display = "inline-block";
        charSpan.textContent = char;
        chars.push(charSpan);
        wordSpan.appendChild(charSpan);
      });
      frag.appendChild(wordSpan);
      if (wIndex < words.length - 1) frag.appendChild(document.createTextNode(" "));
    });
    element.innerHTML = "";
    element.appendChild(frag);
  });

  return { chars };
}

export function initialFX() {
  document.body.style.overflowY = "auto";
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  const landingText = splitToChars([
    ".landing-info h3",
    ".landing-intro h2",
    ".landing-intro h1",
  ]);
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const landingText2 = splitToChars(".landing-h2-info");
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingText3 = splitToChars(".landing-h2-info-1");
  const landingText4 = splitToChars(".landing-h2-1");
  const landingText5 = splitToChars(".landing-h2-2");

  LoopText(landingText2, landingText3);
  LoopText(landingText4, landingText5);
}

function LoopText(Text1: SplitTextLike, Text2: SplitTextLike) {
  var tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}
