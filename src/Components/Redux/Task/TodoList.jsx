import { useRecoilState } from "recoil";
import { todoListState } from "../../../store/todoState";


export default function TodoList() {
  const [todos, setTodos] = useRecoilState(todoListState);

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="space-y-2">
      {todos.length === 0 && (
        <p className="text-gray-500 text-center">No tasks yet</p>
      )}

      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex justify-between items-center border p-2 rounded"
        >
          <span
            onClick={() => toggleTodo(todo.id)}
            className={`cursor-pointer flex-1 ${
              todo.completed
                ? "line-through text-gray-400"
                : ""
            }`}
          >
            {todo.text}
          </span>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="text-red-500 hover:text-red-700 ml-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}