import { useEffect, useState } from 'react';
import { getTodosList } from './api/todos';
import type { Todo } from '../../api/types';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  useEffect(() => {
    async function fetchTodo() {
      try {
        const result = await getTodosList();
        setTodos(result);
      } catch (error) {
        console.error('エラー発生', error);
      }
    }
    fetchTodo();
  }, []);
  return (
    <div>
      <div>
        <h1>Hono Todo</h1>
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
