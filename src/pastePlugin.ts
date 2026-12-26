import { parserCtx, schemaCtx } from "@milkdown/core";
import { hardbreakSchema } from "@milkdown/preset-commonmark";
import { DOMParser, DOMSerializer } from "@milkdown/prose/model";
import { Plugin } from "@milkdown/prose/state";
import { $prose } from "@milkdown/utils";

/**
 * Lets ProseMirror turn newlines in pasted `white-space: pre-wrap` HTML (chat apps,
 * terminals, web pages) into hard breaks instead of spaces. Register after commonmark.
 */
export const preformattedLineBreaks = hardbreakSchema.extendSchema((prev) => (ctx) => ({
  ...prev(ctx),
  linebreakReplacement: true,
}));

/**
 * Keeps the line breaks of pasted plain text.
 *
 * Milkdown's clipboard plugin parses text/plain as markdown, where a single newline is a
 * soft break that shows as a space. Here those become hard breaks. Everything else (rich
 * text, code blocks, text without single newlines) is left to the clipboard plugin, so
 * this must be registered before it.
 */
export const pasteLineBreaks = $prose((ctx) => new Plugin({
  props: {
    handlePaste(view, event) {
      const data = event.clipboardData;
      if (!data || !view.editable || view.state.selection.$from.parent.type.spec.code) return false;
      if (data.getData("text/html") || data.getData("vscode-editor-data")) return false;

      const parsed = ctx.get(parserCtx)(data.getData("text/plain"));
      if (!parsed || typeof parsed === "string") return false;

      const schema = ctx.get(schemaCtx);
      const dom = document.createElement("div");
      dom.append(DOMSerializer.fromSchema(schema).serializeFragment(parsed.content));
      const softBreaks = dom.querySelectorAll('span[data-type="hardbreak"]');
      if (softBreaks.length === 0) return false;
      softBreaks.forEach((node) => node.replaceWith(document.createElement("br")));

      view.dispatch(view.state.tr.replaceSelection(DOMParser.fromSchema(schema).parseSlice(dom)).scrollIntoView());
      return true;
    },
  },
}));
