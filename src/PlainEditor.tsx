import { useEffect, useRef } from "react";

type Props = {
  initial: string;
  /** Called on every edit with a reader for the current text, in the file's own line endings. */
  onChange: (readText: () => string) => void;
  /** Called once mounted, with the textarea so the caller can restore scroll. */
  onReady?: (el: HTMLTextAreaElement) => void;
};

/** A file that uses CRLF throughout. A textarea reports LF only, so edits are converted back. */
export function usesCrlf(text: string): boolean {
  return text.includes("\r\n") && !/(^|[^\r])\n/.test(text);
}

/**
 * Plain mode for text files: the raw text in a textarea, nothing parsed.
 * An untouched file is never rewritten, because the caller saves the original
 * text until onChange has fired.
 */
export function PlainEditor({ initial, onChange, onReady }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const crlf = useRef(usesCrlf(initial));
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    onReadyRef.current?.(el);
    el.focus({ preventScroll: true });
    el.setSelectionRange(0, 0);
  }, []);

  return (
    <textarea
      ref={ref}
      className="marky-plain"
      defaultValue={initial}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      aria-label="Plain text document"
      onInput={() =>
        onChange(() => {
          const value = ref.current?.value ?? "";
          return crlf.current ? value.replace(/\n/g, "\r\n") : value;
        })
      }
    />
  );
}
