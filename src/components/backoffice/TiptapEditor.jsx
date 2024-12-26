import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import { Bold, Italic, Underline, Link, Strikethrough, List, ListOrdered, Heading2 } from "lucide-react";

import { Toggle } from "../ui/toggle";

const TiptapEditor = ({ value, setValue, fieldName }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: true,
        orderedList: true,
        heading: { levels: [1, 2, 3] }, // Enable Heading Levels
      }),
      LinkExtension.configure({
        openOnClick: true,
        autolink: true,
      }),
      // UnderlineExtension,
      // Strike,
      // TextAlignExtension.configure({
      //   types: ["heading", "paragraph"],
      // }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      setValue(fieldName, editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) return null;

  return (
    <div className="tiptap-editor">
      {/* Toolbar */}
      <div className="toolbar flex space-x-2 mb-2">
        {/* Heading Level 2 */}
        <Toggle
          pressed={editor.isActive("heading", { level: 2 })}
          onPressedChange={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className="toolbar-toggle"
        >
          <Heading2 className="h-5 w-5" />
        </Toggle>

        {/* Italic */}
        <Toggle
          pressed={editor.isActive("italic")}
          onPressedChange={() => editor.chain().focus().toggleItalic().run()}
          className="toolbar-toggle"
        >
          <Italic className="h-5 w-5" />
        </Toggle>

        {/* Bold */}
        <Toggle
          pressed={editor.isActive("bold")}
          onPressedChange={() => editor.chain().focus().toggleBold().run()}
          className="toolbar-toggle"
        >
          <Bold className="h-5 w-5" />
        </Toggle>

        {/* Strikethrough */}
        <Toggle
          pressed={editor.isActive("strike")}
          onPressedChange={() => editor.chain().focus().toggleStrike().run()}
          className="toolbar-toggle"
        >
          <Strikethrough className="h-5 w-5" />
        </Toggle>

        {/* Bullet List */}
        <Toggle
          pressed={editor.isActive("bulletList")}
          onPressedChange={() => editor.chain().focus().toggleBulletList().run()}
          className="toolbar-toggle"
        >
          <List className="h-5 w-5" />
        </Toggle>

        {/* Ordered List */}
        <Toggle
          pressed={editor.isActive("orderedList")}
          onPressedChange={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
          className="toolbar-toggle"
        >
          <ListOrdered className="h-5 w-5" />
        </Toggle>

        {/* Link */}
        <Toggle
          pressed={editor.isActive("link")}
          onPressedChange={() => {
            const href = prompt("Enter URL");
            if (href) {
              editor.chain().focus().toggleLink({ href }).run();
            } else {
              editor.chain().focus().unsetLink().run();
            }
          }}
          className="toolbar-toggle"
        >
          <Link className="h-5 w-5" />
        </Toggle>

        {/* Underline */}
        <Toggle
          pressed={editor.isActive("underline")}
          onPressedChange={() => editor.chain().focus().toggleUnderline().run()}
          className="toolbar-toggle"
        >
          <Underline className="h-5 w-5" />
        </Toggle>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapEditor;
