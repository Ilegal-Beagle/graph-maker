// graph.ts
import { useState, Fragment } from "react";
import { Stage, Layer, Rect, Text } from "react-konva";
import { EditorState } from "./editorState";

const ROW = 20;
const COL = ROW;

const CELL_SIZE = 25;
const LABEL_SIZE = 30;
const STROKE_SIZE = 1;

type Cell = {
  color: string,
  hovered: boolean,
};
export type GraphType = Array<Array<Cell>>;

export function Graph({ state, setState }: { state: EditorState, setState: (state: EditorState) => void }) {

  function handleMouseDown(row: number, col: number) {
    setIsDrawing(true);
    const newGraph = state.graph.map((r) => [...r]);
    newGraph[row][col].color = state.currentColor;
    setState({ ...state, graph: newGraph });
  }

  function handleMouseUp(row: number, col: number) {
    setIsDrawing(false);
  }

  function handleMouseMove(row: number, col: number) {
    if (isDrawing) {
      const newGraph = state.graph.map((r) => [...r]);
      newGraph[row][col].color = state.currentColor;
      setState({ ...state, graph: newGraph });
    }
  }

  function handleCellHover(row: number, col: number, isHovered: boolean): void {
    const newGraph = state.graph.map((r) => [...r]);
    newGraph[row][col].hovered = isHovered;
    setState({ ...state, graph: newGraph });
  }

  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  return (
    <Stage
      width={(ROW * CELL_SIZE) + LABEL_SIZE + (ROW * STROKE_SIZE)}
      height={(COL * CELL_SIZE) + LABEL_SIZE + (COL * STROKE_SIZE)}
    >
      <Layer>
        {state.graph.map((row, rowIdx) => {
          return (
            <>
              {rowIdx % 2 === 0 && (
                <Text
                  key={`row-label-${rowIdx}`}
                  x={0}
                  y={CELL_SIZE + (rowIdx * (CELL_SIZE + STROKE_SIZE))}
                  width={CELL_SIZE}
                  height={CELL_SIZE}
                  text={(rowIdx + 1).toString()}
                  fontSize={12}
                  align="right"
                  verticalAlign="middle"
                  fill="white"
                />
              )}
              {row.map((cell, colIdx) => (
                <Fragment key={`col=${colIdx}`}>
                  {rowIdx === 0 && colIdx % 2 === 0 && (
                    <Text
                      key={`col-label-${colIdx}`}
                      y={0}
                      x={CELL_SIZE + (colIdx * (CELL_SIZE + STROKE_SIZE))}
                      width={CELL_SIZE}
                      height={CELL_SIZE}
                      text={(colIdx + 1).toString()}
                      fontSize={12}
                      align="right"
                      verticalAlign="middle"
                      fill="white"
                    />
                  )}
                  <Rect
                    key={`${rowIdx}-${colIdx}`}
                    x={(CELL_SIZE + 5) + (colIdx * (CELL_SIZE + STROKE_SIZE))}
                    y={(CELL_SIZE + 5) + (rowIdx * (CELL_SIZE + STROKE_SIZE))}
                    width={CELL_SIZE}
                    height={CELL_SIZE}
                    fill={cell.color}
                    stroke={cell.hovered ? "#696969" : "#e4e4e7"}
                    strokeWidth={STROKE_SIZE}
                    onMouseDown={() => handleMouseDown(rowIdx, colIdx)}
                    onMouseMove={() => handleMouseMove(rowIdx, colIdx)}
                    onMouseUp={() => handleMouseUp(rowIdx, colIdx)}
                    onMouseEnter={() => handleCellHover(rowIdx, colIdx, true)}
                    onMouseLeave={() => handleCellHover(rowIdx, colIdx, false)}
                  />
                </Fragment>
              ))}
            </>
          );
        })}
      </Layer>
    </Stage>
  );

}