import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
type SplitResult = {
  words: HTMLElement[];
  chars: HTMLElement[];
  revert: () => void;
};

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitResult;
}

gsap.registerPlugin(ScrollTrigger);

function splitElementText(
  element: HTMLElement,
  mode: "words" | "chars"
): SplitResult {
  const originalHTML = element.innerHTML;
  const sourceText = element.textContent ?? "";
  const tokens = sourceText.trim().split(/\s+/).filter(Boolean);

  if (!tokens.length) {
    return {
      words: [],
      chars: [],
      revert: () => {
        element.innerHTML = originalHTML;
      },
    };
  }

  const words: HTMLElement[] = [];
  const chars: HTMLElement[] = [];

  const linesContainer = document.createElement("span");
  linesContainer.className = "split-line";

  tokens.forEach((word, index) => {
    const wordSpan = document.createElement("span");
    wordSpan.style.display = "inline-block";
    wordSpan.style.whiteSpace = "pre";

    if (mode === "chars") {
      word.split("").forEach((char) => {
        const charSpan = document.createElement("span");
        charSpan.textContent = char;
        charSpan.style.display = "inline-block";
        chars.push(charSpan);
        wordSpan.appendChild(charSpan);
      });
    } else {
      wordSpan.textContent = word;
    }

    words.push(wordSpan);
    linesContainer.appendChild(wordSpan);
    if (index < tokens.length - 1) {
      linesContainer.appendChild(document.createTextNode(" "));
    }
  });

  element.innerHTML = "";
  element.appendChild(linesContainer);

  return {
    words,
    chars,
    revert: () => {
      element.innerHTML = originalHTML;
    },
  };
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = splitElementText(para, "words");

    para.anim = gsap.fromTo(
      para.split!.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });
  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }
    title.split = splitElementText(title, "chars");
    title.anim = gsap.fromTo(
      title.split!.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  ScrollTrigger.refresh();
}
