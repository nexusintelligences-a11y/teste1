/**
 * Global type definitions for Lipi
 */

import { ReactNode } from "react";

// Fix React.FCC type
declare module "react" {
  interface FCC<P = {}> {
    (props: P & { children?: ReactNode }): ReactElement | null;
    displayName?: string;
  }
}

// Core Notion-like types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  icon?: string;
  ownerId: string;
  members: WorkspaceMember[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  workspaceId: string;
  role: "owner" | "admin" | "member" | "guest";
  joinedAt: Date;
}

export interface Page {
  id: string;
  title: string;
  icon?: string;
  cover?: string;
  content: Block[];
  parentId?: string; // For hierarchical pages
  workspaceId: string;
  authorId: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Block {
  id: string;
  type: BlockType;
  content: Record<string, any>;
  properties: Record<string, any>;
  parentId?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type BlockType = 
  | "paragraph"
  | "heading_1"
  | "heading_2" 
  | "heading_3"
  | "bulleted_list"
  | "numbered_list"
  | "todo"
  | "toggle"
  | "quote"
  | "code"
  | "divider"
  | "image"
  | "file"
  | "embed"
  | "callout"
  | "equation"
  | "table"
  | "column"
  | "column_list";

// Database types (Notion-style databases)
export interface Database {
  id: string;
  title: string;
  description?: string;
  properties: DatabaseProperty[];
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DatabaseProperty {
  id: string;
  name: string;
  type: PropertyType;
  config: Record<string, any>;
}

export type PropertyType = 
  | "title"
  | "text"
  | "number"
  | "select"
  | "multi_select"
  | "date"
  | "checkbox"
  | "url"
  | "email"
  | "phone"
  | "formula"
  | "relation"
  | "rollup"
  | "created_time"
  | "created_by"
  | "last_edited_time"
  | "last_edited_by";

export interface DatabaseRow {
  id: string;
  databaseId: string;
  properties: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

// View types for databases
export interface DatabaseView {
  id: string;
  databaseId: string;
  name: string;
  type: "table" | "board" | "calendar" | "gallery" | "list" | "timeline";
  filters: ViewFilter[];
  sorts: ViewSort[];
  groups: ViewGroup[];
}

export interface ViewFilter {
  property: string;
  condition: string;
  value: any;
}

export interface ViewSort {
  property: string;
  direction: "asc" | "desc";
}

export interface ViewGroup {
  property: string;
}