
export function Toolbar() {
    function handleSelect() {
        console.log("switched to different mode")
    }

    return (<div className="flex gap-1">
        <ToolbarButton label="color" onClick={handleSelect} />
        <ToolbarButton label="select" onClick={handleSelect} />
    </div>)
}

function ToolbarButton({ label, onClick }: { label: string, onClick: () => void }) {
    return (<button
        className="p-1 hover:bg-zinc-800"
        onClick={onClick}
    >{label}</button>)
}