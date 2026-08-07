import { createContext, useState, useContext, SetStateAction } from "react";
import { EditorModes } from "../types/enums";
import { EditorState } from "../editor/editorState";
import { createGraph } from "../types/graph";
import { EditorContextType } from "../types/context";

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({ children }: { children: any }) {
  const [mode, setMode] = useState(EditorModes.Color);
  const [state, setState] = useState<EditorState>({
    currentColor: "white",
    graph: createGraph(20, 20),
  })

  return (
    <EditorContext.Provider value={{ mode, setMode, state, setState }}>
      {children}
    </EditorContext.Provider>
  );
}

export const useEditorContext = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("useEditorContext must be used within EditorProvider");
  }
  return context;
};
