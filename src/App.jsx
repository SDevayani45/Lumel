import React, { useState } from "react";
import Table from "./components/Table";
import { initialData } from "./data";

function App() {
  const [rows, setRows] = useState(initialData);

  return (
    <div className="App">
      <Table rows={rows} setRows={setRows} />
    </div>
  );
}

export default App;
