// @vitest-environment jsdom
import { Editor, defaultValueCtx, editorViewCtx, rootCtx, serializerCtx } from "@milkdown/core";
import { clipboard } from "@milkdown/plugin-clipboard";
import { commonmark } from "@milkdown/preset-commonmark";
import { gfm } from "@milkdown/preset-gfm";
import { TextSelection } from "@milkdown/prose/state";
import { afterEach, describe, expect, it } from "vitest";
import { pasteLineBreaks, preformattedLineBreaks } from "./pastePlugin";

let editor: Editor | undefined;

afterEach(async () => {
  await editor?.destroy();
  editor = undefined;
  document.body.innerHTML = "";
});

/** Paste through the real editor plugins, as a clipboard event would. */
async function paste(data: Record<string, string>, initial = "") {
  const root = document.body.appendChild(document.createElement("div"));
  editor = await Editor.make()
    .config((ctx) => {
      ctx.set(rootCtx, root);
      ctx.set(defaultValueCtx, initial);
    })
    .use(commonmark)
    .use(gfm)
    .use(preformattedLineBreaks)
    .use(pasteLineBreaks)
    .use(clipboard)
    .create();
  return editor.action((ctx) => {
    const view = ctx.get(editorViewCtx);
    view.dispatch(view.state.tr.setSelection(TextSelection.atEnd(view.state.doc)));
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", {
      value: { getData: (type: string) => data[type] ?? "", files: [], items: [], types: Object.keys(data) },
    });
    view.dom.dispatchEvent(event);
    return { doc: view.state.doc, dom: view.dom, markdown: ctx.get(serializerCtx)(view.state.doc) };
  });
}

describe("pasting plain text", () => {
  it.each(["a\nb\n\nc", "a\r\nb\r\n\r\nc"])("keeps single newlines and paragraph breaks: %j", async (text) => {
    const { doc, dom, markdown } = await paste({ "text/plain": text });
    expect(doc.childCount).toBe(2);
    expect(doc.child(0).textContent).toBe("a\nb");
    expect(doc.child(1).textContent).toBe("c");
    // A soft break renders as a space, so the line break must be a real <br>.
    expect(dom.querySelectorAll('br[data-type="hardbreak"]')).toHaveLength(1);
    expect(markdown).toBe("a\\\nb\n\nc\n");
  });

  it("joins the pasted lines onto the paragraph at the cursor", async () => {
    const { markdown } = await paste({ "text/plain": "a\nb" }, "start ");
    expect(markdown).toBe("starta\\\nb\n");
  });

  it("keeps newlines literal inside a code block", async () => {
    const { doc } = await paste({ "text/plain": "a\nb\n\nc" }, "```\nx\n```");
    expect(doc.child(0).type.name).toBe("code_block");
    expect(doc.child(0).textContent).toBe("xa\nb\n\nc");
  });

  it("still turns markdown into headings, lists and code blocks", async () => {
    const { doc } = await paste({ "text/plain": "# title\n\n- item\n- two\n\n```\nx\ny\n```\n\na\nb" });
    const types: string[] = [];
    doc.forEach((node) => void types.push(node.type.name));
    expect(types).toEqual(["heading", "bullet_list", "code_block", "paragraph"]);
    expect(doc.child(1).childCount).toBe(2);
    expect(doc.child(2).textContent).toBe("x\ny");
  });

  it("keeps newlines in preformatted HTML, and only there", async () => {
    const pre = await paste({ "text/plain": "a\nb", "text/html": '<span style="white-space: pre-wrap">a\nb</span>' });
    expect(pre.markdown).toBe("a\\\nb\n");
    await editor?.destroy();
    const wrapped = await paste({ "text/plain": "a b", "text/html": "<p>a\nb</p>" });
    expect(wrapped.markdown).toBe("a b\n");
  });

  it("leaves rich text to the HTML it came with", async () => {
    const { doc } = await paste({ "text/plain": "a\nb", "text/html": "<p>a <strong>b</strong></p>" });
    expect(doc.textContent).toBe("a b");
  });
});
