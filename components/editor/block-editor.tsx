"use client";

import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useState, useCallback, useEffect } from "react";
import { BlockType } from "@/lib/db/schema";
import { SlashCommand } from "./slash-command";
import { BlockToolbar } from "./block-toolbar";
import { cn } from "@/lib/utils";

interface Block {
  id: string;
  type: BlockType;
  content: string;
  properties?: Record<string, any>;
  order: number;
}

interface BlockEditorProps {
  pageId: string;
  blocks: Block[];
  onBlocksChange: (blocks: Block[]) => void;
  title: string;
  onTitleChange: (title: string) => void;
  className?: string;
}

export function BlockEditor({ pageId, blocks, onBlocksChange, title, onTitleChange, className }: BlockEditorProps) {
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [showSlashCommand, setShowSlashCommand] = useState(false);
  const [slashPosition, setSlashPosition] = useState({ x: 0, y: 0 });
  const [currentBlockId, setCurrentBlockId] = useState<string | null>(null);

  const handleSlashCommand = useCallback((editor: Editor) => {
    const { selection } = editor.state;
    const { from } = selection;
    const text = editor.state.doc.textBetween(from - 1, from);
    
    if (text === "/") {
      const coords = editor.view.coordsAtPos(from);
      setSlashPosition({ x: coords.left, y: coords.bottom });
      setShowSlashCommand(true);
    } else {
      setShowSlashCommand(false);
    }
  }, []);

  const createNewBlock = useCallback((type: BlockType, content: string = "") => {
    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      content,
      order: blocks.length,
    };
    
    onBlocksChange([...blocks, newBlock]);
    return newBlock.id;
  }, [blocks, onBlocksChange]);

  const updateBlock = useCallback((blockId: string, updates: Partial<Block>) => {
    const updatedBlocks = blocks.map(block =>
      block.id === blockId ? { ...block, ...updates } : block
    );
    onBlocksChange(updatedBlocks);
  }, [blocks, onBlocksChange]);

  const deleteBlock = useCallback((blockId: string) => {
    const filteredBlocks = blocks.filter(block => block.id !== blockId);
    onBlocksChange(filteredBlocks);
  }, [blocks, onBlocksChange]);

  const moveBlock = useCallback((blockId: string, direction: "up" | "down") => {
    const blockIndex = blocks.findIndex(block => block.id === blockId);
    if (blockIndex === -1) return;

    const newBlocks = [...blocks];
    const targetIndex = direction === "up" ? blockIndex - 1 : blockIndex + 1;
    
    if (targetIndex >= 0 && targetIndex < newBlocks.length) {
      [newBlocks[blockIndex], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[blockIndex]];
      newBlocks.forEach((block, index) => {
        block.order = index;
      });
      onBlocksChange(newBlocks);
    }
  }, [blocks, onBlocksChange]);

  const handleSlashCommandSelect = useCallback((type: BlockType) => {
    setShowSlashCommand(false);
    createNewBlock(type);
  }, [createNewBlock]);

  return (
    <div className={cn("block-editor relative", className)}>
      {/* Page Title */}
      <div className="mb-8">
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Untitled"
          className="w-full text-4xl font-bold bg-transparent border-none outline-none placeholder-gray-400"
        />
      </div>

      {/* Blocks */}
      <div className="space-y-2">
        {blocks.map((block) => (
          <BlockComponent
            key={block.id}
            block={block}
            isSelected={selectedBlockId === block.id}
            onSelect={(blockId) => setSelectedBlockId(blockId)}
            onUpdate={(updates) => updateBlock(block.id, updates)}
            onDelete={() => deleteBlock(block.id)}
            onMove={(direction) => moveBlock(block.id, direction)}
            onSlashCommand={handleSlashCommand}
            setCurrentBlockId={setCurrentBlockId}
          />
        ))}
      </div>

      {/* Add new block button */}
      <div className="mt-4">
        <button
          onClick={() => createNewBlock("paragraph")}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          + Add a block
        </button>
      </div>

      {/* Slash Command Menu */}
      {showSlashCommand && (
        <SlashCommand
          position={slashPosition}
          onSelect={handleSlashCommandSelect}
          onClose={() => setShowSlashCommand(false)}
        />
      )}
    </div>
  );
}

interface BlockComponentProps {
  block: Block;
  isSelected: boolean;
  onSelect: (blockId: string) => void;
  onUpdate: (updates: Partial<Block>) => void;
  onDelete: () => void;
  onMove: (direction: "up" | "down") => void;
  onSlashCommand: (editor: Editor) => void;
  setCurrentBlockId: (blockId: string | null) => void;
}

function BlockComponent({
  block,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
  onMove,
  onSlashCommand,
  setCurrentBlockId,
}: BlockComponentProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: getPlaceholderText(block.type),
      }),
    ],
    content: block.content,
    onUpdate: ({ editor }) => {
      onUpdate({ content: editor.getHTML() });
    },
    onSelectionUpdate: ({ editor }) => {
      onSlashCommand(editor);
    },
    onFocus: () => {
      onSelect(block.id);
      setCurrentBlockId(block.id);
    },
    onBlur: () => {
      setCurrentBlockId(null);
    },
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== block.content) {
      editor.commands.setContent(block.content);
    }
  }, [editor, block.content]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      // Create new paragraph block
      const newBlockId = crypto.randomUUID();
      const newBlock: Block = {
        id: newBlockId,
        type: "paragraph",
        content: "",
        order: block.order + 1,
      };
      onUpdate({ order: block.order });
      // This would need to be handled at the parent level
    }
    
    if (event.key === "Backspace" && editor?.isEmpty) {
      event.preventDefault();
      onDelete();
    }
  }, [editor, block.order, onUpdate, onDelete]);

  return (
    <div
      className={cn(
        "group relative rounded-md transition-all duration-200",
        isSelected && "ring-2 ring-blue-500 ring-offset-2"
      )}
      onClick={() => onSelect(block.id)}
    >
      {/* Block Toolbar */}
      {isSelected && (
        <BlockToolbar
          block={block}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onMove={onMove}
        />
      )}

      {/* Block Content */}
      <div className={cn("relative", getBlockStyles(block.type))}>
        <EditorContent
          editor={editor}
          className="prose prose-sm max-w-none"
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
}

function getPlaceholderText(type: BlockType): string {
  switch (type) {
    case "heading_1":
      return "Heading 1";
    case "heading_2":
      return "Heading 2";
    case "heading_3":
      return "Heading 3";
    case "paragraph":
      return "Type '/' for commands";
    case "bulleted_list":
      return "List item";
    case "numbered_list":
      return "1. List item";
    case "quote":
      return "Quote";
    case "code":
      return "Code block";
    case "to_do":
      return "To-do";
    case "toggle":
      return "Toggle";
    case "callout":
      return "Callout";
    default:
      return "Type something...";
  }
}

function getBlockStyles(type: BlockType): string {
  switch (type) {
    case "heading_1":
      return "text-3xl font-bold";
    case "heading_2":
      return "text-2xl font-semibold";
    case "heading_3":
      return "text-xl font-semibold";
    case "quote":
      return "border-l-4 border-gray-300 pl-4 italic";
    case "code":
      return "bg-gray-100 p-4 rounded-md font-mono text-sm";
    case "callout":
      return "bg-blue-50 border border-blue-200 p-4 rounded-md";
    default:
      return "text-base";
  }
}