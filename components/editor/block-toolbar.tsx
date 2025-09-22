"use client";

import { useState } from "react";
import { BlockType } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import {
  GripVertical,
  Plus,
  MoreHorizontal,
  Copy,
  Trash2,
  ArrowUp,
  ArrowDown,
  Type,
  Hash,
  List,
  ListOrdered,
  Quote,
  Code,
  CheckSquare,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

interface Block {
  id: string;
  type: BlockType;
  content: string;
  properties?: Record<string, any>;
  order: number;
}

interface BlockToolbarProps {
  block: Block;
  onUpdate: (updates: Partial<Block>) => void;
  onDelete: () => void;
  onMove: (direction: "up" | "down") => void;
}

const blockTypeIcons: Record<BlockType, React.ReactNode> = {
  paragraph: <Type className="w-4 h-4" />,
  heading_1: <Hash className="w-4 h-4" />,
  heading_2: <Hash className="w-4 h-4" />,
  heading_3: <Hash className="w-4 h-4" />,
  bulleted_list: <List className="w-4 h-4" />,
  numbered_list: <ListOrdered className="w-4 h-4" />,
  to_do: <CheckSquare className="w-4 h-4" />,
  toggle: <ChevronRight className="w-4 h-4" />,
  quote: <Quote className="w-4 h-4" />,
  divider: <Type className="w-4 h-4" />,
  callout: <AlertCircle className="w-4 h-4" />,
  code: <Code className="w-4 h-4" />,
  image: <Type className="w-4 h-4" />,
  file: <Type className="w-4 h-4" />,
  table: <Type className="w-4 h-4" />,
  kanban: <Type className="w-4 h-4" />,
  gallery: <Type className="w-4 h-4" />,
  list: <Type className="w-4 h-4" />,
  calendar: <Type className="w-4 h-4" />,
  timeline: <Type className="w-4 h-4" />,
};

const blockTypeLabels: Record<BlockType, string> = {
  paragraph: "Text",
  heading_1: "Heading 1",
  heading_2: "Heading 2", 
  heading_3: "Heading 3",
  bulleted_list: "Bulleted List",
  numbered_list: "Numbered List",
  to_do: "To-do",
  toggle: "Toggle",
  quote: "Quote",
  divider: "Divider",
  callout: "Callout",
  code: "Code",
  image: "Image",
  file: "File",
  table: "Table",
  kanban: "Board",
  gallery: "Gallery",
  list: "List",
  calendar: "Calendar",
  timeline: "Timeline",
};

export function BlockToolbar({ block, onUpdate, onDelete, onMove }: BlockToolbarProps) {
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const handleTypeChange = (newType: BlockType) => {
    onUpdate({ type: newType });
    setShowTypeMenu(false);
  };

  const handleDuplicate = () => {
    // This would need to be implemented at the parent level
    // For now, just close the menu
    setShowMoreMenu(false);
  };

  return (
    <div className="absolute -left-12 top-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* Drag Handle */}
      <button
        className="p-1 rounded hover:bg-gray-100 cursor-grab active:cursor-grabbing"
        draggable
      >
        <GripVertical className="w-4 h-4 text-gray-400" />
      </button>

      {/* Add Block */}
      <button
        className="p-1 rounded hover:bg-gray-100"
        onClick={() => {
          // This would create a new block after the current one
        }}
      >
        <Plus className="w-4 h-4 text-gray-400" />
      </button>

      {/* Block Type Selector */}
      <div className="relative">
        <button
          className="p-1 rounded hover:bg-gray-100 flex items-center gap-1"
          onClick={() => setShowTypeMenu(!showTypeMenu)}
        >
          {blockTypeIcons[block.type]}
          <span className="text-xs text-gray-500">
            {blockTypeLabels[block.type]}
          </span>
        </button>

        {showTypeMenu && (
          <div className="absolute top-8 left-0 bg-white rounded-lg shadow-lg border border-gray-200 z-50 w-48 max-h-64 overflow-y-auto">
            {Object.entries(blockTypeLabels).map(([type, label]) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type as BlockType)}
                className={cn(
                  "w-full flex items-center gap-2 p-2 text-left hover:bg-gray-50",
                  block.type === type && "bg-blue-50 text-blue-600"
                )}
              >
                {blockTypeIcons[type as BlockType]}
                <span className="text-sm">{label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* More Actions */}
      <div className="relative">
        <button
          className="p-1 rounded hover:bg-gray-100"
          onClick={() => setShowMoreMenu(!showMoreMenu)}
        >
          <MoreHorizontal className="w-4 h-4 text-gray-400" />
        </button>

        {showMoreMenu && (
          <div className="absolute top-8 left-0 bg-white rounded-lg shadow-lg border border-gray-200 z-50 w-40">
            <button
              onClick={() => onMove("up")}
              className="w-full flex items-center gap-2 p-2 text-left hover:bg-gray-50"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-sm">Move up</span>
            </button>
            <button
              onClick={() => onMove("down")}
              className="w-full flex items-center gap-2 p-2 text-left hover:bg-gray-50"
            >
              <ArrowDown className="w-4 h-4" />
              <span className="text-sm">Move down</span>
            </button>
            <button
              onClick={handleDuplicate}
              className="w-full flex items-center gap-2 p-2 text-left hover:bg-gray-50"
            >
              <Copy className="w-4 h-4" />
              <span className="text-sm">Duplicate</span>
            </button>
            <div className="border-t border-gray-100 my-1" />
            <button
              onClick={onDelete}
              className="w-full flex items-center gap-2 p-2 text-left hover:bg-red-50 text-red-600"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm">Delete</span>
            </button>
          </div>
        )}
      </div>

      {/* Click outside handlers */}
      {(showTypeMenu || showMoreMenu) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowTypeMenu(false);
            setShowMoreMenu(false);
          }}
        />
      )}
    </div>
  );
}