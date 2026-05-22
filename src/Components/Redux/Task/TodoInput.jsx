import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { todoListState, todoInputState } from "../../../store/todoState";

export default function TodoInput() {
  const [text, setText] = useState("");
  const setTodos = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);

    setText("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="flex-1 border p-2 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo..."
      />
      <button
        onClick={addTodo}
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  );
}