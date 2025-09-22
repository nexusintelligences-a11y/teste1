"use client";

import { useState, useEffect } from "react";
import { BlockEditor } from "@/components/editor/block-editor";
import { useRouter } from "next/navigation";
import { Loader2, Save, Share, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface PageData {
  id: string;
  title: string;
  workspaceId: string;
  content: any[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface PageEditorProps {
  pageId: string;
  workspaceId: string;
}

export function PageEditor({ pageId, workspaceId }: PageEditorProps) {
  const router = useRouter();
  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [blocks, setBlocks] = useState<any[]>([]);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load page data
  useEffect(() => {
    async function loadPage() {
      try {
        setLoading(true);
        const response = await fetch(`/api/pages/${pageId}`);
        
        if (!response.ok) {
          throw new Error("Failed to load page");
        }
        
        const pageData = await response.json();
        setPage(pageData);
        setTitle(pageData.title || "");
        setBlocks(pageData.blocks || []);
      } catch (error) {
        console.error("Error loading page:", error);
        toast.error("Failed to load page");
        router.push(`/dashboard/${workspaceId}`);
      } finally {
        setLoading(false);
      }
    }

    loadPage();
  }, [pageId, workspaceId, router]);

  // Auto-save functionality
  useEffect(() => {
    if (!page) return;

    const timeoutId = setTimeout(async () => {
      if (title !== page.title || JSON.stringify(blocks) !== JSON.stringify(page.blocks || [])) {
        await savePage();
      }
    }, 2000); // Auto-save after 2 seconds of inactivity

    return () => clearTimeout(timeoutId);
  }, [title, blocks, page]);

  const savePage = async () => {
    if (!page) return;

    try {
      setSaving(true);
      
      const response = await fetch(`/api/pages/${pageId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content: blocks,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save page");
      }

      // Update local page state to prevent save loop
      const updatedPageData = await response.json();
      setPage({ ...page, title, blocks, updatedAt: new Date() });
      setLastSaved(new Date());
      toast.success("Page saved");
    } catch (error) {
      console.error("Error saving page:", error);
      toast.error("Failed to save page");
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    try {
      // Toggle page visibility
      const response = await fetch(`/api/pages/${pageId}/share`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isPublic: !page?.isPublic,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update sharing settings");
      }

      const updatedPage = await response.json();
      setPage(updatedPage);
      
      if (updatedPage.isPublic) {
        // Copy public link to clipboard
        const publicUrl = `${window.location.origin}/public/${pageId}`;
        await navigator.clipboard.writeText(publicUrl);
        toast.success("Public link copied to clipboard");
      } else {
        toast.success("Page is now private");
      }
    } catch (error) {
      console.error("Error updating sharing:", error);
      toast.error("Failed to update sharing settings");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Page not found</p>
        <Button
          onClick={() => router.push(`/dashboard/${workspaceId}`)}
          variant="outline"
          className="mt-4"
        >
          Go back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {saving && (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                )}
                {!saving && lastSaved && (
                  <span>
                    Saved {lastSaved.toLocaleTimeString()}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={savePage}
                disabled={saving}
                variant="outline"
                size="sm"
              >
                <Save className="w-4 h-4 mr-1" />
                Save
              </Button>
              
              <Button
                onClick={handleShare}
                variant="outline"
                size="sm"
              >
                <Share className="w-4 h-4 mr-1" />
                {page.isPublic ? "Public" : "Share"}
              </Button>

              <Button variant="ghost" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled"
            className="w-full text-4xl font-bold bg-transparent border-none outline-none placeholder-gray-400 resize-none"
          />
        </div>

        {/* Block Editor */}
        <BlockEditor
          pageId={pageId}
          blocks={blocks}
          onBlocksChange={setBlocks}
          title={title}
          onTitleChange={setTitle}
        />
      </div>
    </div>
  );
}