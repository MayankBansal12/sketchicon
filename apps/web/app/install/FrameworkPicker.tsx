import Check from "@sketchicon/lucide/icons/check";
import ChevronDown from "@sketchicon/lucide/icons/chevron-down";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { SketchIcon } from "sketchicon/runtime";

import { RoughTag } from "../components/RoughBox";
import { palette } from "../theme";
import { frameworks, type Framework, type InstallTarget } from "./frameworks";

type Props =
  | { context: "install"; value: InstallTarget; onChange: (value: InstallTarget) => void }
  | { context: "snippet"; value: Framework; onChange: (value: Framework) => void };

export function FrameworkPicker(props: Props) {
  const listId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ text: "", time: 0 });
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const install = props.context === "install";
  const options = install && props.value !== "auto"
    ? [...frameworks, { id: "auto", label: "Use default" } as const]
    : frameworks;
  const selected = options.findIndex(({ id }) => id === props.value);
  const label = (index: number) => {
    const option = options[index];
    if (!option) return "Select framework";
    return !install && option.id === "next" ? "Next.js (server)" : option.label;
  };

  useLayoutEffect(() => {
    if (!open) return;
    const menu = list.current!;
    const button = trigger.current!;
    function position() {
      const rect = button.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom;
      const above = rect.top;
      const flip = below < menu.scrollHeight + 20 && above > below;
      menu.dataset.side = flip ? "top" : "bottom";
      menu.style.maxHeight = `${Math.max(80, (flip ? above : below) - 20)}px`;
    }
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (active !== null) {
      list.current?.children[active]?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [active]);

  useEffect(() => {
    if (!open) {
      search.current = { text: "", time: 0 };
      return;
    }
    function dismiss(event: PointerEvent) {
      if (!trigger.current?.parentElement?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    if (option.id !== "auto") props.onChange(option.id);
    else if (props.context === "install") props.onChange("auto");
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        setActive(active === null ? Math.max(0, selected) : Math.min(last, active + 1));
        break;
      case "ArrowUp":
        setActive(active === null ? (selected < 0 ? last : selected) : Math.max(0, active - 1));
        break;
      case "Home": setActive(0); break;
      case "End": setActive(last); break;
      case "Enter":
      case " ":
        if (active === null) setActive(Math.max(0, selected));
        else choose(active);
        break;
      case "Escape":
        if (!open) return;
        event.stopPropagation();
        setActive(null);
        break;
      default: {
        if (event.key.length !== 1) return;
        const now = performance.now();
        const prefix = now - search.current.time < 600 ? search.current.text : "";
        const text = prefix + event.key.toLowerCase();
        search.current = { text, time: now };
        const match = options.findIndex((_, index) => label(index).toLowerCase().startsWith(text));
        if (match >= 0) setActive(match);
      }
    }
    event.preventDefault();
  }

  return (
    <div className="framework-picker">
      <button
        ref={trigger}
        type="button"
        role="combobox"
        className="framework-trigger"
        aria-label={selected < 0 ? "Select framework" : `${install ? "Install" : "Code"} framework, ${label(selected)}`}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => setActive(open ? null : Math.max(0, selected))}
        onBlur={() => setActive(null)}
        onKeyDown={handleKey}
      >
        {install && <RoughTag seed={51} fill={palette.accentWash} stroke={palette.accent} />}
        <span>{label(selected)}</span>
        <SketchIcon icon={ChevronDown} size={16} />
      </button>
      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label="Framework"
          className="framework-options"
          onMouseDown={(event) => event.preventDefault()}
        >
          {options.map(({ id }, index) => (
            <li
              key={id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={selected === index}
              data-active={active === index}
              data-reset={id === "auto"}
              onPointerMove={(event) => { if (event.pointerType === "mouse") setActive(index); }}
              onClick={() => choose(index)}
            >
              {label(index)}
              {selected === index && <SketchIcon icon={Check} size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
