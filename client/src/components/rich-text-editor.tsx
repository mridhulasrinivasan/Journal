import { useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Bold, Italic, Underline, List, ListOrdered, 
  Quote, Heading1, Heading2, AlignLeft, AlignCenter, 
  AlignRight, Undo, Redo
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({ content, onChange, placeholder = "Start writing...", className }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
    }
  }, []);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput();
  };

  const formatButtons = [
    { icon: Bold, command: "bold", tooltip: "Bold" },
    { icon: Italic, command: "italic", tooltip: "Italic" },
    { icon: Underline, command: "underline", tooltip: "Underline" },
  ];

  const headingButtons = [
    { icon: Heading1, command: "formatBlock", value: "h1", tooltip: "Heading 1" },
    { icon: Heading2, command: "formatBlock", value: "h2", tooltip: "Heading 2" },
  ];

  const listButtons = [
    { icon: List, command: "insertUnorderedList", tooltip: "Bullet List" },
    { icon: ListOrdered, command: "insertOrderedList", tooltip: "Numbered List" },
    { icon: Quote, command: "formatBlock", value: "blockquote", tooltip: "Quote" },
  ];

  const alignButtons = [
    { icon: AlignLeft, command: "justifyLeft", tooltip: "Align Left" },
    { icon: AlignCenter, command: "justifyCenter", tooltip: "Align Center" },
    { icon: AlignRight, command: "justifyRight", tooltip: "Align Right" },
  ];

  return (
    <div className={cn("flex flex-col h-full", className)}>
      <div className="flex items-center gap-1 p-2 border-b border-border bg-muted/30 rounded-t-xl flex-wrap">
        <div className="flex items-center gap-0.5">
          {formatButtons.map(({ icon: Icon, command, tooltip }) => (
            <Button
              key={command}
              variant="ghost"
              size="icon"
              onClick={() => execCommand(command)}
              title={tooltip}
              data-testid={`button-format-${command}`}
              className="h-8 w-8"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <div className="flex items-center gap-0.5">
          {headingButtons.map(({ icon: Icon, command, value, tooltip }) => (
            <Button
              key={tooltip}
              variant="ghost"
              size="icon"
              onClick={() => execCommand(command, value)}
              title={tooltip}
              data-testid={`button-format-${value}`}
              className="h-8 w-8"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <div className="flex items-center gap-0.5">
          {listButtons.map(({ icon: Icon, command, value, tooltip }) => (
            <Button
              key={tooltip}
              variant="ghost"
              size="icon"
              onClick={() => execCommand(command, value)}
              title={tooltip}
              data-testid={`button-format-${command}`}
              className="h-8 w-8"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <div className="flex items-center gap-0.5">
          {alignButtons.map(({ icon: Icon, command, tooltip }) => (
            <Button
              key={command}
              variant="ghost"
              size="icon"
              onClick={() => execCommand(command)}
              title={tooltip}
              data-testid={`button-format-${command}`}
              className="h-8 w-8"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => execCommand("undo")}
            title="Undo"
            data-testid="button-undo"
            className="h-8 w-8"
          >
            <Undo className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => execCommand("redo")}
            title="Redo"
            data-testid="button-redo"
            className="h-8 w-8"
          >
            <Redo className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        data-placeholder={placeholder}
        data-testid="input-editor-content"
        className={cn(
          "flex-1 p-6 overflow-y-auto outline-none",
          "font-serif text-base leading-relaxed",
          "prose prose-sm dark:prose-invert max-w-none",
          "prose-headings:font-sans prose-headings:font-semibold",
          "prose-h1:text-2xl prose-h2:text-xl",
          "prose-blockquote:border-l-amber-400 prose-blockquote:bg-amber-50/50 dark:prose-blockquote:bg-amber-950/20 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg",
          "focus:outline-none",
          "[&:empty]:before:content-[attr(data-placeholder)] [&:empty]:before:text-muted-foreground [&:empty]:before:pointer-events-none"
        )}
      />
    </div>
  );
}
