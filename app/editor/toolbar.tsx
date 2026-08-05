// Toolbar.tsx

import { EditorState } from "./editorState";


export function Toolbar({ state, setState }:
    { state: EditorState, setState: (state: EditorState) => void }) {

    const COLORS = [
        { name: 'white', hex: '#ffffff' },
        { name: 'red', hex: '#ef4444' },
        { name: 'green', hex: '#22c55e' },
        { name: 'amber', hex: '#f59e0b' },
    ];

    return (<div className="flex p-2 w-full gap-1 justify-center">
        {
            COLORS.map((color) => (
                <button
                    key={`button-${color.name}`}
                    className={`size-9 border rounded cursor-pointer hover:opacity-80`}
                    style={{
                        backgroundColor: color.hex,
                        borderColor: color.hex
                    }}
                    onClick={() => setState({...state, currentColor: color.hex})}
                />
            ))
        }
    </div>);
}