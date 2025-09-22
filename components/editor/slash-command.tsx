"use client";

import { useState, useEffect } from "react";
import { BlockType } from "@/lib/db/schema";
import { cn } from "@/lib/utils";
import {
  Type,
  Hash,
  List,
  ListOrdered,
  Quote,
  Code,
  CheckSquare,
  ChevronRight,
  AlertCircle,
  Minus,
  Image,
  FileText,
  Calendar,
  Database,
} from "lucide-react";

interface SlashCommandProps {
  position: { x: number; y: number };
  onSelect: (type: BlockType) => void;
  onClose: () => void;
}

interface BlockTypeOption {
  type: BlockType;
  label: string;
  description: string;
  icon: React.ReactNode;
  category: "basic" | "media" | "database" | "advanced";
}

const blockOptions: BlockTypeOption[] = [
  // Basic blocks
  {
    type: "paragraph",
    label: "Text",
    description: "Just start writing with plain text.",
    icon: <Type className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "heading_1",
    label: "Heading 1",
    description: "Big section heading.",
    icon: <Hash className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "heading_2",
    label: "Heading 2",
    description: "Medium section heading.",
    icon: <Hash className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "heading_3",
    label: "Heading 3",
    description: "Small section heading.",
    icon: <Hash className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "bulleted_list",
    label: "Bulleted list",
    description: "Create a simple bulleted list.",
    icon: <List className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "numbered_list",
    label: "Numbered list",
    description: "Create a list with numbering.",
    icon: <ListOrdered className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "to_do",
    label: "To-do list",
    description: "Track tasks with a to-do list.",
    icon: <CheckSquare className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "toggle",
    label: "Toggle list",
    description: "Toggles can hide and show content inside.",
    icon: <ChevronRight className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "quote",
    label: "Quote",
    description: "Capture a quote.",
    icon: <Quote className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "divider",
    label: "Divider",
    description: "Visually divide blocks.",
    icon: <Minus className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "callout",
    label: "Callout",
    description: "Make writing stand out.",
    icon: <AlertCircle className="w-4 h-4" />,
    category: "basic",
  },
  {
    type: "code",
    label: "Code",
    description: "Capture a code snippet.",
    icon: <Code className="w-4 h-4" />,
    category: "basic",
  },
  
  // Media blocks
  {
    type: "image",
    label: "Image",
    description: "Upload or embed with a link.",
    icon: <Image className="w-4 h-4" />,
    category: "media",
  },
  {
    type: "file",
    label: "File",
    description: "Upload or embed a file.",
    icon: <FileText className="w-4 h-4" />,
    category: "media",
  },
  
  // Database blocks
  {
    type: "table",
    label: "Table",
    description: "Create a table view.",
    icon: <Database className="w-4 h-4" />,
    category: "database",
  },
  {
    type: "kanban",
    label: "Board",
    description: "Create a kanban board.",
    icon: <Database className="w-4 h-4" />,
    category: "database",
  },
  {
    type: "gallery",
    label: "Gallery",
    description: "Create a gallery view.",
    icon: <Database className="w-4 h-4" />,
    category: "database",
  },
  {
    type: "list",
    label: "List",
    description: "Create a list view.",
    icon: <Database className="w-4 h-4" />,
    category: "database",
  },
  {
    type: "calendar",
    label: "Calendar",
    description: "Create a calendar view.",
    icon: <Calendar className="w-4 h-4" />,
    category: "database",
  },
  {
    type: "timeline",
    label: "Timeline",
    description: "Create a timeline view.",
    icon: <Calendar className="w-4 h-4" />,
    category: "database",
  },
];

export function SlashCommand({ position, onSelect, onClose }: SlashCommandProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredOptions = blockOptions.filter(option => {
    const matchesSearch = option.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         option.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || option.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredOptions.length);
          break;
        case "ArrowUp":
          event.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length);
          break;
        case "Enter":
          event.preventDefault();
          if (filteredOptions[selectedIndex]) {
            onSelect(filteredOptions[selectedIndex].type);
          }
          break;
        case "Escape":
          event.preventDefault();
          onClose();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredOptions, onSelect, onClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest(".slash-command")) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const categories = [
    { id: "all", label: "All" },
    { id: "basic", label: "Basic" },
    { id: "media", label: "Media" },
    { id: "database", label: "Database" },
    { id: "advanced", label: "Advanced" },
  ];

  return (
    <div
      className="slash-command fixed z-50 bg-white rounded-lg shadow-lg border border-gray-200 w-80 max-h-96 overflow-hidden"
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      {/* Search Input */}
      <div className="p-3 border-b border-gray-100">
        <input
          type="text"
          placeholder="Search for a block type..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setSelectedIndex(0);
          }}
          className="w-full text-sm border-none outline-none placeholder-gray-400"
          autoFocus
        />
      </div>

      {/* Category Tabs */}
      <div className="flex border-b border-gray-100">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => {
              setActiveCategory(category.id);
              setSelectedIndex(0);
            }}
            className={cn(
              "px-3 py-2 text-xs font-medium border-b-2 transition-colors",
              activeCategory === category.id
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Options List */}
      <div className="max-h-64 overflow-y-auto">
        {filteredOptions.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            No blocks found
          </div>
        ) : (
          filteredOptions.map((option, index) => (
            <button
              key={option.type}
              onClick={() => onSelect(option.type)}
              className={cn(
                "w-full flex items-start gap-3 p-3 text-left hover:bg-gray-50 transition-colors",
                index === selectedIndex && "bg-blue-50 border-r-2 border-blue-500"
              )}
            >
              <div className="flex-shrink-0 mt-0.5 text-gray-400">
                {option.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-gray-900">
                  {option.label}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {option.description}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}