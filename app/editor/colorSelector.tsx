// Toolbar.tsx

import { useEditorContext } from "../context/editorContext";

export function ColorSelector() {
  const COLORS = [
    { name: 'white', hex: '#ffffff' },
    { name: 'red', hex: '#ef4444' },
    { name: 'green', hex: '#22c55e' },
    { name: 'amber', hex: '#f59e0b' },
  ];
  let { state } = useEditorContext();

  return (
    <div className="flex p-2 gap-1">
      {
        COLORS.map((color) => (
          <button
            key={`button-${color.name}`}
            className={`size-5 border rounded cursor-pointer hover:opacity-80`}
            style={{
              backgroundColor: color.hex,
              borderColor: color.hex
            }}
            onClick={() => state.currentColor = color.hex}
          />
        ))
      }
    </div>

  );
}