'use client';
import { Graph } from "./graph";
import { ColorSelector } from "./colorSelector";
import { Toolbar } from "../components/toolBar";
import { EditorProvider } from "../context/editorContext";

export default function EditorPage() {
  return (
    <EditorProvider>
      <div className="flex h-screen bg-zinc-50 dark:bg-black">
        <main className="flex-1 flex flex-col">

          {/* toolbar */}
          <div className="flex w-full border-b border-zinc-200 dark:border-zinc-800 justify-between">
            <Toolbar />
            <ColorSelector />
          </div>

          <div className="flex h-full justify-center bg-white dark:bg-zinc-900">
            <div className="content-center">
              <Graph />
            </div>
          </div>
        </main>
      </div>
    </EditorProvider>
  );
}

