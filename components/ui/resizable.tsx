/**
 * Resizable panels UI component
 */
"use client";

import React from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

// Re-export react-resizable-panels components with correct names
export const ResizablePanel = Panel;
export const ResizablePanelGroup = PanelGroup;

interface ResizableHandleProps {
  withHandle?: boolean;
  className?: string;
}

export function ResizableHandle({ withHandle = false, className = "" }: ResizableHandleProps) {
  return (
    <PanelResizeHandle 
      className={`w-1 bg-gray-200 hover:bg-gray-300 transition-colors ${withHandle ? "cursor-col-resize" : ""} ${className}`} 
    />
  );
}

// Keep the old exports for backward compatibility
export { Panel, PanelGroup, PanelResizeHandle };