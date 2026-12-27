import { useState, type ReactNode } from "react";
import s from "./Accordion.module.css";

type AccordionProps = {
  data: Array<{ title: string, text: string }>,
};

export default function Accordion({ data }: AccordionProps) {
  const [curOpen, setCurOpen] = useState<number | null>(null);

  return (
    <div className={s["accordion"]}>
      {data.map((el, i) => (
        <AccordionItem
          key={el.title}
          curOpen={curOpen}
          onOpen={setCurOpen}
          title={el.title}
          num={i}
        >
          {el.text}
        </AccordionItem>
      ))}
    </div>
  );
}

type AccordionItemProps = {
  num: number,
  title: string,
  curOpen: number | null,
  onOpen: (isOpen: number | null) => void,
  children: ReactNode,
};

function AccordionItem({ num, title, curOpen, onOpen, children }: AccordionItemProps) {
  const isOpen = num === curOpen;

  function handleToggle() {
    onOpen(isOpen ? null : num);
  }

  return (
    <div
      className={`${s["item"]} ${isOpen ? s["open"] : ""}`}
      onClick={handleToggle}
    >
      <p className={s["number"]}>{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className={s["title"]}>{title}</p>
      <p className={s["icon"]}>{isOpen ? "-" : "+"}</p>

      {isOpen && <div className={s["content-box"]}>{children}</div>}
    </div>
  );
}
