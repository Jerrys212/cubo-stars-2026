import { Fragment } from "react";

export function RichText({ text }: { text: string }) {
  return text.split("\n").map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 ? <br /> : null}
      {line.split("*").map((part, partIndex) =>
        partIndex % 2 === 1 ? (
          <span key={partIndex} className="gold">{part}</span>
        ) : (
          <Fragment key={partIndex}>{part}</Fragment>
        ),
      )}
    </Fragment>
  ));
}
