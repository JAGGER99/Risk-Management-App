import React from "react";

const colorLabels = {
  empty: "Empty",
  green: "Green",
  yellow: "Yellow",
  red: "Red"
};

export default function MatrixEditor({ matrix, onCellCycle }) {
  return (
    <div className="matrix-editor-wrapper">
      <div className="matrix-editor-legend">
        <span>
          Click a cell to cycle <strong>empty</strong>, <strong>green</strong>,{" "}
          <strong>yellow</strong>, and <strong>red</strong>.
        </span>
      </div>

      <div className="matrix-editor">
        {matrix.map((row, rowIndex) =>
          row.map((color, columnIndex) => (
            <button
              key={`${rowIndex}-${columnIndex}`}
              type="button"
              className={`matrix-editor-cell ${color}`}
              onClick={() => onCellCycle(rowIndex, columnIndex)}
              aria-label={`Row ${rowIndex + 1}, Column ${columnIndex + 1}, ${
                colorLabels[color]
              }`}
            >
              {rowIndex + 1},{columnIndex + 1}
            </button>
          )),
        )}
      </div>
    </div>
  );
}
