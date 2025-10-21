export const calculateGrandTotal = (rows) => {
  return rows?.reduce((total, row) => total + row.value, 0);
};

const updateParentValues = (node) => {
  if (node.children) {
    node.children = node.children.map(updateParentValues);
    node.value = node.children.reduce((sum, child) => sum + child.value, 0);
  }
  return node;
};

export const updateValueByPercentage = (rows, id, percentage) => {
  const traverse = (nodes) =>
    nodes.map((node) => {
      if (node.id === id) {
        const newVal = node.value + (node.value * percentage) / 100;
        return updateParentValues({ ...node, value: newVal });
      } else if (node.children) {
        return updateParentValues({ ...node, children: traverse(node.children) });
      }
      return node;
    });
  return traverse(rows);
};

export const updateValueDirectly = (rows, id, newValue) => {
  const traverse = (nodes) =>
    nodes.map((node) => {
      if (node.id === id) {
        // If parent, redistribute to children
        if (node.children) {
          const total = node.children.reduce((sum, child) => sum + child.value, 0);
          const updatedChildren = node.children.map((child) => {
            const ratio = child.value / total;
            const updatedValue = newValue * ratio;
            return {
              ...child,
              value: updatedValue
            };
          });
          const updatedNode = {
            ...node,
            value: newValue,
            children: updatedChildren
          };
          return updateParentValues(updatedNode);
        } else {
          return { ...node, value: newValue };
        }
      } else if (node.children) {
        return updateParentValues({ ...node, children: traverse(node.children) });
      }
      return node;
    });
  return traverse(rows);
};
