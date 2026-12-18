export default function SectionHeading({
  eyebrow,
  title,
  copy,
  titleId,
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={[
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "eyebrow",
          centered ? "justify-center" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span
          aria-hidden="true"
          className="h-px w-7 bg-gradient-to-r from-violet-400/90 to-transparent"
        />
        {eyebrow}
      </span>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {copy ? (
        <p className={["section-copy", centered ? "mx-auto" : ""].join(" ")}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
