import { useState } from "react";
import "./App.css";
import Form from "./components/Form.jsx";
import List from "./components/List.jsx";

function App() {
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = (novaTarefa) => {
    setTarefas([...tarefas, novaTarefa]);
  };

  const removerTarefa = (index) => {
    setTarefas(tarefas.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>📝 To-Do List</h1>
      <Form onAdd={adicionarTarefa} />
      <List tarefas={tarefas} onRemove={removerTarefa} />
    </div>
  );
}

export default App;
