import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { EditorContext } from "@tiptap/react";
import { createElement } from "react";
import { ImageResizer } from "../src/extensions/image-resizer";

const tiptapRequire = createRequire(import.meta.resolve("@tiptap/react"));
const { renderToStaticMarkup } = tiptapRequire("react-dom/server");

test("ImageResizer does not look up a resize target for a selected image in a read-only editor", () => {
  const editor = {
    isEditable: false,
    isActive: (name) => name === "image",
  };

  const markup = renderToStaticMarkup(
    createElement(EditorContext.Provider, { value: { editor } }, createElement(ImageResizer)),
  );

  assert.equal(markup, "");
});
