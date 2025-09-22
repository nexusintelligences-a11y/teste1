/**
 * Database queries and operations
 */

import { db, pages, workspaces, workspaceMembers, files, blocks } from "@/lib/db";
import { eq, and, isNull } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";

// Get pages (files) in a workspace - with authorization
export async function getFiles(workspaceId: string) {
  try {
    const user = await requireAuth();
    
    // Verify user has access to workspace
    const membership = await db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, user.id)
        )
      )
      .limit(1)
      .then(res => res[0]);
      
    if (!membership) {
      throw new Error("Access denied: Not a member of this workspace");
    }
    
    return await db
      .select()
      .from(pages)
      .where(
        and(
          eq(pages.workspaceId, workspaceId),
          eq(pages.isArchived, false)
        )
      )
      .orderBy(pages.updatedAt);
  } catch (error) {
    console.error('Error fetching files:', error);
    return [];
  }
}

// Get folders (pages with children) in a workspace - with authorization
export async function getFolders(workspaceId: string) {
  try {
    const user = await requireAuth();
    
    // Verify user has access to workspace
    const membership = await db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, user.id)
        )
      )
      .limit(1)
      .then(res => res[0]);
      
    if (!membership) {
      throw new Error("Access denied: Not a member of this workspace");
    }
    
    return await db
      .select()
      .from(pages)
      .where(
        and(
          eq(pages.workspaceId, workspaceId),
          eq(pages.isArchived, false),
          isNull(pages.parentId)
        )
      )
      .orderBy(pages.updatedAt);
  } catch (error) {
    console.error('Error fetching folders:', error);
    return [];
  }
}

// Get workspace by ID - with authorization
export async function getWorkspace(workspaceId: string) {
  try {
    const user = await requireAuth();
    
    // Verify user has access to workspace
    const membership = await db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, workspaceId),
          eq(workspaceMembers.userId, user.id)
        )
      )
      .limit(1)
      .then(res => res[0]);
      
    if (!membership) {
      throw new Error("Access denied: Not a member of this workspace");
    }
    
    return await db
      .select()
      .from(workspaces)
      .where(eq(workspaces.id, workspaceId))
      .limit(1)
      .then(res => res[0]);
  } catch (error) {
    console.error('Error fetching workspace:', error);
    return null;
  }
}

// Get user's workspaces
export async function getUserWorkspaces(userId: string) {
  try {
    return await db
      .select({
        id: workspaces.id,
        name: workspaces.name,
        icon: workspaces.icon,
        role: workspaceMembers.role,
        createdAt: workspaces.createdAt,
      })
      .from(workspaces)
      .innerJoin(workspaceMembers, eq(workspaces.id, workspaceMembers.workspaceId))
      .where(eq(workspaceMembers.userId, userId));
  } catch (error) {
    console.error('Error fetching user workspaces:', error);
    return [];
  }
}

// Get page with blocks - with authorization
export async function getPageWithBlocks(pageId: string) {
  try {
    const user = await requireAuth();
    
    const page = await db
      .select()
      .from(pages)
      .where(eq(pages.id, pageId))
      .limit(1)
      .then(res => res[0]);
      
    if (!page) return null;
    
    // Verify user has access to the workspace containing this page
    const membership = await db
      .select()
      .from(workspaceMembers)
      .where(
        and(
          eq(workspaceMembers.workspaceId, page.workspaceId),
          eq(workspaceMembers.userId, user.id)
        )
      )
      .limit(1)
      .then(res => res[0]);
      
    if (!membership) {
      throw new Error("Access denied: Not a member of this workspace");
    }
    
    const pageBlocks = await db
      .select()
      .from(blocks)
      .where(eq(blocks.pageId, pageId))
      .orderBy(blocks.order);
      
    return {
      ...page,
      blocks: pageBlocks,
    };
  } catch (error) {
    console.error('Error fetching page with blocks:', error);
    return null;
  }
}