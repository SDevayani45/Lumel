
import { useState } from "react";
const initialData = [
  {
    id: 'electronics',
    label: 'Electronics',
    value: 1400, // Will be calculated dynamically
    children: [
      {
        id: 'phones',
        label: 'Phones',
        value: 800,
      },
      {
        id: 'laptops',
        label: 'Laptops',
        value: 600,
      },
    ],
  },
];

function calculateValue(node) {
  if (node.children && node.children.length > 0) {
    return node.children.reduce((sum, child) => sum + calculateValue(child), 0);
  }
  return node.value;
}

function HierarchicalRow({ node, onValueChange }) {
  const calculatedValue = node.children ? calculateValue(node) : node.value;

  return (
    <div style={{ marginLeft: 20 }}>
      <span>{node.label}</span>
      <input
        type="number"
        value={node.value}
        onChange={e => onValueChange(node.id, Number(e.target.value))}
        disabled={!!node.children}
      />
      <span> Value: {calculatedValue}</span>
      <button>Button1</button>
      <button>Button2</button>
      {node.children &&
        node.children.map((child) => (
          <HierarchicalRow
            key={child.id}
            node={child}
            onValueChange={onValueChange}
          />
        ))}
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(initialData);

  function handleValueChange(id, value) {
    function update(nodes) {
      return nodes.map((node) => {
        if (node.id === id) {
          return { ...node, value };
        }
        if (node.children) {
          return { ...node, children: update(node.children) };
        }
        return node;
      });
    }
    setData(update(data));
  }

  return (
    <div>
      <h1>Simple Hierarchical Table</h1>
      {data.map(row => (
        <HierarchicalRow
          key={row.id}
          node={row}
          onValueChange={handleValueChange}
        />
      ))}
    </div>
  );
}


