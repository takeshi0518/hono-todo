import type { Todo } from '../../../api/types';

type TodoListProps = {
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
};

export default function TodoList({ todos, isLoading, error }: TodoListProps) {
  if (isLoading) return <p>ローディング中...</p>;
  if (error) return <div>{error}</div>;
  if (todos.length === 0) return <div>表示できるtodoがありません</div>;

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>{t.title}</li>
      ))}
    </ul>
  );
}
