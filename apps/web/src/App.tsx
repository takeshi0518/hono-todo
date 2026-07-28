import { useEffect, useState } from 'react';
import { getTodosList } from './api/todos';
import type { Todo } from '../../api/types';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchTodo() {
      try {
        const result = await getTodosList();
        setTodos(result);
      } catch (err) {
        console.error(err);
        setError('todoの取得に失敗しました。');
      } finally {
        setIsLoading(false);
      }
    }
    fetchTodo();
  }, []);

  return (
    <div>
      <div>
        <h1>Hono Todo</h1>
        {isLoading && <p>ローディング中...</p>}
        {error && <div>{error}</div>}
        {!isLoading && !error && todos.length === 0 && (
          <div>表示できるtodoがありません</div>
        )}
        <ul>
          {todos.map((t) => (
            <li key={t.id}>{t.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
