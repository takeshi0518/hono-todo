import type { Todo } from '../../../api/types';

type TodoListProps = {
  todos: Todo[];
  isLoading: boolean;
  todoError: string | null;
  removeTodo: (id: number) => Promise<void>;
};

export default function TodoList({
  todos,
  isLoading,
  todoError,
  removeTodo,
}: TodoListProps) {
  if (isLoading) return <p>ローディング中...</p>;
  if (todoError) return <div>{todoError}</div>;
  if (todos.length === 0) return <div>表示できるtodoがありません</div>;

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <span>{t.title}</span>
          <button type="button" onClick={() => removeTodo(t.id)}>
            削除
          </button>
        </li>
      ))}
    </ul>
  );
}
