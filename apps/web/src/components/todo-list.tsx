import type { Todo } from '../../../api/types';

type TodoListProps = {
  todos: Todo[];
  isLoading: boolean;
  todoError: string | null;
};

export default function TodoList({
  todos,
  isLoading,
  todoError,
}: TodoListProps) {
  if (isLoading) return <p>ローディング中...</p>;
  if (todoError) return <div>{todoError}</div>;
  if (todos.length === 0) return <div>表示できるtodoがありません</div>;

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>{t.title}</li>
      ))}
    </ul>
  );
}
