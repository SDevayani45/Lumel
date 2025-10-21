import  { useState } from "react";
import { updateValueByPercentage, updateValueDirectly } from "../utils";

const TableRow = ({ row, level, updateRows, rows }) => {
  const [input, setInput] = useState("");

  const onPercentAlloc = () => {
    const updatedRows = updateValueByPercentage(rows, row.id, parseFloat(input));
    updateRows(updatedRows);
  };

  const onDirectAlloc = () => {
    const updatedRows = updateValueDirectly(rows, row.id, parseFloat(input));
    updateRows(updatedRows);
  };

  const paddingLeft = `${level * 20}px`;
  const variance = ((row.value - row.originalValue) / row.originalValue) * 100;

  return (
    <>
      <tr>
        <td style={{ paddingLeft }}>{row.label}</td>
        <td>{row.value.toFixed(2)}</td>
        <td>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </td>
        <td>
          <button onClick={onPercentAlloc}>%</button>
        </td>
        <td>
          <button onClick={onDirectAlloc}>Val</button>
        </td>
        <td>{isNaN(variance) ? "0%" : `${variance.toFixed(2)}%`}</td>
      </tr>
      {row.children &&
        row.children.map((child) => (
          <TableRow
            key={child.id}
            row={child}
            level={level + 1}
            updateRows={updateRows}
            rows={rows}
          />
        ))}
    </>
  );
};

export default TableRow;
