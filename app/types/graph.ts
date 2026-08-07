export type GraphType = Array<Array<Cell>>;

export const createGraph = (row: number, col: number): GraphType =>
    Array.from({ length: row }, (_, i) =>
        Array.from({ length: col }, (_, j) => ({
            color: "#ffffff",
            hovered: false
        }))
    );