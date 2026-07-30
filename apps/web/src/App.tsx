import React, { useEffect, useState } from 'react';
import { addTodo, getTodosList } from './api/todos';
import type { Todo } from '../../api/types';
import TodoForm from './components/todo-form';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmit, setIsSubmit] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleAddTodo = async (title: string) => {
    try {
      setIsSubmit(true);
      const newTodo = await addTodo(title);
      setTodos([...todos, newTodo]);
      setSubmitError(null);
    } catch (err) {
      console.error(err);
      setSubmitError('todoの登録に失敗しました。');
    } finally {
      setIsSubmit(false);
    }
  };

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
        <TodoForm isSubmit={isSubmit} onSubmit={handleAddTodo} />
        {isLoading && <p>ローディング中...</p>}
        {error && <div>{error}</div>}
        {submitError && <div>{submitError}</div>}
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
