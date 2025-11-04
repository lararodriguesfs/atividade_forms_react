import { useState } from "react";
import "./Form.css";

function Form({ onAdd }) {
  const [tarefa, setTarefa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tarefa.trim() === "") return;
    onAdd(tarefa);
    setTarefa("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
        placeholder="Digite uma tarefa..."
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default Form;
