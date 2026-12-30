"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

// Styled replacement for a native <select>.
// options: [{ value, label, hint? }]
// A hidden required input keeps the browser's "please select" form validation working.
export default function CourseSelect({ options, value, onChange, placeholder = "Select an option", required, onFocus, onBlur }) {
    const [open, setOpen] = useState(false);
    const [highlight, setHighlight] = useState(-1);
    const rootRef = useRef(null);
    const buttonRef = useRef(null);
    const listId = useId();

    const selected = options.find((o) => o.value === value);

    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [open]);

    const openList = () => {
        setHighlight(Math.max(0, options.findIndex((o) => o.value === value)));
        setOpen(true);
    };

    const choose = (opt) => {
        onChange(opt.value);
        setOpen(false);
        buttonRef.current?.focus();
    };

    const onKeyDown = (e) => {
        if (!open) {
            if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
                e.preventDefault();
                openList();
            }
            return;
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlight((h) => (h + 1) % options.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlight((h) => (h - 1 + options.length) % options.length);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (options[highlight]) choose(options[highlight]);
        } else if (e.key === "Escape" || e.key === "Tab") {
            setOpen(false);
        }
    };

    return (
        <div ref={rootRef} className="relative">
            <button
                ref={buttonRef}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => (open ? setOpen(false) : openList())}
                onKeyDown={onKeyDown}
                onFocus={onFocus}
                onBlur={onBlur}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border text-left text-[14px] font-medium outline-none transition-all duration-300 cursor-pointer ${
                    open
                        ? "bg-white border-[#f41f11]/40 shadow-[0_0_0_3px_rgba(244,31,17,0.06)]"
                        : "bg-[#fafaf9] border-slate-200/80 hover:border-slate-300 focus:border-[#f41f11]/40 focus:bg-white focus:shadow-[0_0_0_3px_rgba(244,31,17,0.06)]"
                }`}
            >
                <span className={`truncate ${selected ? "text-[#120402]" : "text-slate-400"}`}>
                    {selected ? selected.label : placeholder}
                    {selected?.hint && <span className="text-slate-400 font-medium"> · {selected.hint}</span>}
                </span>
                <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${open ? "rotate-180 text-[#f41f11]" : ""}`} />
            </button>

            {/* Keeps native required-field validation */}
            {required && (
                <input
                    tabIndex={-1}
                    aria-hidden="true"
                    required
                    value={value}
                    onChange={() => {}}
                    onFocus={() => buttonRef.current?.focus()}
                    className="absolute inset-x-0 bottom-0 h-px opacity-0 pointer-events-none"
                />
            )}

            {open && (
                <ul
                    id={listId}
                    role="listbox"
                    className="absolute z-30 left-0 right-0 mt-2 p-1.5 bg-white border border-slate-200/80 rounded-2xl shadow-[0_20px_45px_-15px_rgba(18,4,2,0.2)] max-h-72 overflow-auto"
                >
                    {options.map((opt, i) => {
                        const isSelected = opt.value === value;
                        const isHighlighted = i === highlight;
                        return (
                            <li
                                key={opt.value}
                                role="option"
                                aria-selected={isSelected}
                                onMouseEnter={() => setHighlight(i)}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => choose(opt)}
                                className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl cursor-pointer transition-colors ${
                                    isHighlighted ? "bg-[#f41f11]/[0.06]" : ""
                                }`}
                            >
                                <span className="min-w-0">
                                    <span className={`block text-[14px] font-bold ${isSelected ? "text-[#f41f11]" : "text-[#120402]"}`}>
                                        {opt.label}
                                    </span>
                                    {opt.hint && <span className="block text-[12.5px] font-medium text-slate-500 mt-0.5">{opt.hint}</span>}
                                </span>
                                {isSelected && <Check className="w-4 h-4 shrink-0 text-[#f41f11]" strokeWidth={2.5} />}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
