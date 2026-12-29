import { isValidElement, type ReactNode } from "react";
import BlurText from "../BlurText";

function dialogTextFromChildren(children: ReactNode): string {
  if (typeof children === "string") return children.trim();
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children
      .map((child) => dialogTextFromChildren(child))
      .join("")
      .trim();
  }
  if (isValidElement(children) && children.props.children) {
    return dialogTextFromChildren(children.props.children as ReactNode);
  }
  return "";
}

export function EmphasisDialogWords({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const text = dialogTextFromChildren(children);
  if (!text) return null;

  return (
    <BlurText
      text={text}
      className={className}
      animateBy="words"
      direction="bottom"
      delay={55}
      stepDuration={0.14}
      threshold={0.2}
      animationFrom={{ opacity: 0, y: 8, filter: "blur(4px)" }}
      animationTo={[{ opacity: 1, y: 0, filter: "blur(0px)" }]}
    />
  );
}