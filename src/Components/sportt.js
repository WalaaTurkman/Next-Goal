import React, { useState } from "react";
import CommandLine from "./CommandLine";

function App() {
  const [commands, setCommands] = useState([
    "افتح الملف",
    "احفظ التغييرات",
    "أغلق البرنامج",
  ]);
  const [newCommand, setNewCommand] = useState("");

  const handleInputChange = (e) => {
    setNewCommand(e.target.value);
  };

  const handleAddCommand = () => {
    if (newCommand) {
      setCommands([...commands, newCommand]);
      setNewCommand("");
    }
  };

  return (
    <div>
      <h1>واجهة موجه الأوامر</h1>
      <CommandLine commands={commands} />
      
      <input
        type="text"
        value={newCommand}
        onChange={handleInputChange}
        placeholder="أدخل أمرًا جديدًا"
      />
      <button onClick={handleAddCommand}>أضف الأمر</button>
    </div>
  );
}

export default App;

