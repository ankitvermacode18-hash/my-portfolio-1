import { useEffect, useState } from "react";

export default function useActiveSection(ids) {
  const [activeSection, setActiveSection] = useState(ids[0] ?? "");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;

        const mostVisible = visible.reduce((current, entry) =>
          entry.intersectionRatio > current.intersectionRatio
            ? entry
            : current,
        );

        setActiveSection(mostVisible.target.id);
      },
      {
        rootMargin: "-38% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return activeSection;
}
