import { useState } from "react";
import DucatiList from "../src/component/DucatiList/DucatiList"

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <DucatiList />
    </>
  );
}

export default App;