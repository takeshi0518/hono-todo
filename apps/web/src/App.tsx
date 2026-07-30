import React, { useEffect, useState } from 'react';
import { addTodo, getTodosList } from './api/todos';
import type { Todo } from '../../api/types';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmit, setIsSubmit] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [todoContent, setTodoContent] = useState<string>('');

  const handleTodo = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodoContent(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!todoContent.trim()) return;

    try {
      setIsSubmit(true);
      const newTodo = await addTodo(todoContent);
      setTodos([...todos, newTodo]);
      setTodoContent('');
      setSubmitError(null);
    } catch (err) {
      console.error(err);
      setSubmitError('todoの登録に失敗しました');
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
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              value={todoContent}
              onChange={(e) => handleTodo(e)}
              placeholder="タスクを入力してください"
            />
            <button type="submit" disabled={isSubmit}>
              送信
            </button>
          </div>
        </form>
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
