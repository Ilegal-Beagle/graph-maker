'use client';
import { useEffect, useRef, useState } from "react";
import { Graph } from "./graph";
import { Toolbar } from "./toolbar";
import { EditorState } from "./editorState";

export default function EditorPage() {

  const ROW = 20;
  const COL = 20;

  const shapeRef = useRef(null);
  useEffect(() => {
    console.log(shapeRef.current);
  });

  const [state, setState] = useState<EditorState>({
    currentColor: "white",
    graph: Array.from({ length: ROW }, (_, i) =>
      Array.from({ length: COL }, (_, j) => ({ color: "#ffffff", hovered: false }))
    )
  })

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-black">
      <main className="flex-1 flex flex-col">
        <div className="grid border-b border-zinc-200 dark:border-zinc-800 justify-between">
          <div className="flex w-screen">
            <div className="size-5 m-3" style={{ backgroundColor: state.currentColor }} />
            <Toolbar state={state} setState={setState} />
          </div>
        </div>

        <div className="flex h-full justify-center bg-white dark:bg-zinc-900">
          <div className="content-center">
            <Graph state={state} setState={setState} />
          </div>
        </div>
      </main>
    </div>
  );
}

