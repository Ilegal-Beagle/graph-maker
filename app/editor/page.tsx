const rows = 10;
const cols = 10;
const matrix = Array.from({ length: rows }, (_, i) =>
  Array.from({ length: cols }, (_, j) => i * cols + j)
);

export default function EditorPage() {
  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-black">
      <main className="flex-1 flex flex-col">
        <div className="border-b border-zinc-200 dark:border-zinc-800 py-2 flex justify-between gap-4">
          <div className="">
            <a className="px-2">File</a>
            <a className="px-2">Edit</a>
          </div>
          <a className="px-5">Save</a>
        </div>

        <div className="flex h-full justify-center bg-white dark:bg-zinc-900">
          <div className="justify-center">
            {matrix.map((row, rowIndex) => (
              <div>
                {row.map((element, elementIndex) => (
                  <button className="size-5 bg-white border-1"></button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
