import { createContext } from "react";
import { EditorState } from "../editor/editorState";
import { EditorModes } from "./enums";

export interface EditorContextType {
  mode: EditorModes;
  setMode: (mode: EditorModes) => void;
  state: EditorState;
  setState: (state: EditorState) => void;
}

export const EditorContext = createContext<EditorContextType | undefined>(undefined);
