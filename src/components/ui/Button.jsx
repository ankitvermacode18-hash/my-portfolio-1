import { motion, useReducedMotion } from "framer-motion";
import { buttonClasses } from "../../utils/buttonStyles";

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  external,
  download,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const isExternal = external ?? /^https?:\/\//.test(href);

  return (
    <motion.a
      href={href}
      className={buttonClasses({ variant, size, className })}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      {...(isExternal
        ? { target: "_blank", rel: "noreferrer noopener" }
        : {})}
      {...(download ? { download } : {})}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}
