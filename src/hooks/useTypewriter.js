import { useEffect, useState } from "react";

export function useTypewriter(words, typingSpeed = 100, deletingSpeed = 50, pause = 1500) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) {
      return undefined;
    }

    const currentWord = words[index];
    const isWordComplete = !deleting && subIndex === currentWord.length;
    const isWordDeleted = deleting && subIndex === 0;

    const timeout = setTimeout(
      () => {
        if (isWordComplete) {
          setDeleting(true);
          return;
        }

        if (isWordDeleted) {
          setDeleting(false);
          setIndex((value) => (value + 1) % words.length);
          return;
        }

        setSubIndex((value) => value + (deleting ? -1 : 1));
      },
      isWordComplete ? pause : deleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [deleting, deletingSpeed, index, pause, subIndex, typingSpeed, words]);

  return `${words[index]?.slice(0, subIndex) || ""}`;
}
