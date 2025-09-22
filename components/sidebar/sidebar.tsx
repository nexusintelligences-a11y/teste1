/**
 * Notion-style sidebar component
 */
"use client";

import React from "react";

interface SidebarProps {
  workspaceId?: string;
  isCollapsed?: boolean;
}

export function Sidebar({ workspaceId, isCollapsed = false }: SidebarProps) {
  return (
    <aside className={`h-full border-r bg-gray-50 dark:bg-gray-900 ${isCollapsed ? "w-14" : "w-64"}`}>
      <div className="p-4">
        {!isCollapsed && (
          <>
            <h2 className="font-semibold text-lg">Workspace</h2>
            {/* TODO: Implement complete sidebar with page tree, templates, etc. */}
            <div className="mt-4 space-y-2">
              <div className="text-sm text-gray-600">Pages will be listed here</div>
            </div>
          </>
        )}
        {isCollapsed && (
          <div className="text-center text-xl">📄</div>
        )}
      </div>
    </aside>
  );
}