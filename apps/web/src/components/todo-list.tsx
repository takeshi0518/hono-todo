import type { Todo } from '../../../api/types';

type TodoListProps = {
  todos: Todo[];
  isLoading: boolean;
  todoError: string | null;
  removeTodo: (id: number) => Promise<void>;
  toggleTodo: (id: number, completed: boolean) => Promise<void>;
};

export default function TodoList({
  todos,
  isLoading,
  todoError,
  removeTodo,
  toggleTodo,
}: TodoListProps) {
  if (isLoading) return <p className="text-sm text-gray-500">ローディング中...</p>;
  if (todoError) return <div className="text-sm text-red-600">{todoError}</div>;
  if (todos.length === 0)
    return <div className="text-sm text-gray-500">表示できるtodoがありません</div>;

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((t) => (
        <li
          key={t.id}
          className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2"
        >
          <input
            type="checkbox"
            checked={t.completed}
            onChange={() => toggleTodo(t.id, !t.completed)}
            className="accent-blue-600"
          />
          <span
            className={
              t.completed
                ? 'flex-1 text-sm text-gray-400 line-through'
                : 'flex-1 text-sm text-gray-900'
            }
          >
            {t.title}
          </span>
          <button
            type="button"
            onClick={() => removeTodo(t.id)}
            className="rounded-md px-2 py-1 text-sm text-red-600"
          >
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
