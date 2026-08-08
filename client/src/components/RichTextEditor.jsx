import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState, useEffect } from "react";
import api from "../api/axios";

function RichTextEditor({ content, setContent }) {

  const [loadingAI, setLoadingAI] = useState(false);
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  });

  useEffect(() => {
  if (editor && content) {
    editor.commands.setContent(content);
  }
}, [content, editor]);

  if (!editor) return null;

  

const improveContent = async () => {
  if (!editor.getHTML()) {
    alert("Please write something first.");
    return;
  }

  try {
    setLoadingAI(true);

    const { data } = await api.post("/ai/improve-content", {
      content: editor.getHTML(),
    });

    if (data.success) {
      editor.commands.setContent(data.content);
      setContent(data.content);
    }

  } catch (error) {
    console.log(error);
    alert("Failed to improve content.");
  } finally {
    setLoadingAI(false);
  }
};

const checkGrammar = async () => {
  if (!editor.getHTML()) {
    alert("Please write something first.");
    return;
  }

  try {
    setLoadingAI(true);

    const { data } = await api.post("/ai/check-grammar", {
      content: editor.getHTML(),
    });

    if (data.success) {
      editor.commands.setContent(data.content);
      setContent(data.content);
    }

  } catch (error) {
    console.log(error);
    alert("Grammar check failed.");
  } finally {
    setLoadingAI(false);
  }
};

  

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="flex gap-2 p-3 border-b bg-gray-100">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="px-3 py-1 border rounded"
        >
          <b>B</b>
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="px-3 py-1 border rounded italic"
        >
          I
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className="px-3 py-1 border rounded"
        >
          • List
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className="px-3 py-1 border rounded"
        >
          1. List
        </button>
        {/* AI Buttons */}

        <button
  type="button"
  onClick={improveContent}
  disabled={loadingAI}
  className="ml-auto bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
>
  {loadingAI ? "Improving..." : "✨ AI Content Improver"}
</button>

          <button
  type="button"
  onClick={checkGrammar}
  disabled={loadingAI}
  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
>
  {loadingAI ? "Checking..." : "📝 AI Grammar Checker"}
</button>

      </div>

          <div className="p-4 min-h-64 bg-white">
        <EditorContent editor={editor} />
          </div>
    </div>
  );
}

export default RichTextEditor;