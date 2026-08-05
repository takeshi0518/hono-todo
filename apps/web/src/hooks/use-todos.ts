import { useEffect, useState } from 'react';
import { addTodo, deleteTodo, getTodosList, updateTodo } from '../api/todos';
import type { Todo } from '../../../api/types';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoError, setTodoError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState({
    create: false,
    delete: false,
    toggle: false,
  });

  useEffect(() => {
    async function fetchTodo() {
      try {
        const result = await getTodosList();
        setTodos(result);
      } catch (err) {
        console.error(err);
        setTodoError('todoの取得に失敗しました');
      } finally {
        setIsLoading(false);
      }
    }
    fetchTodo();
  }, []);

  const createTodo = async (title: string) => {
    try {
      setIsSubmitting((prev) => ({ ...prev, create: true }));
      const newTodo = await addTodo(title);
      setTodos((prev) => [...prev, newTodo]);
      setSubmitError(null);
    } catch (err) {
      console.error(err);
      setSubmitError('todoの登録に失敗しました');
    } finally {
      setIsSubmitting((prev) => ({ ...prev, create: false }));
    }
  };

  const removeTodo = async (id: number) => {
    try {
      setIsSubmitting((prev) => ({ ...prev, delete: true }));
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setSubmitError(null);
    } catch (err) {
      console.error(err);
      setSubmitError('todoの削除に失敗しました');
    } finally {
      setIsSubmitting((prev) => ({ ...prev, delete: false }));
    }
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    try {
      setIsSubmitting((prev) => ({ ...prev, toggle: true }));
      await updateTodo(id, completed);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t))
      );
      setSubmitError(null);
    } catch (err) {
      console.error(err);
      setSubmitError('todoの更新に失敗しました');
    } finally {
      setIsSubmitting((prev) => ({ ...prev, toggle: false }));
    }
  };

  return {
    createTodo,
    removeTodo,
    toggleTodo,
    todos,
    todoError,
    isLoading,
    isSubmitting,
    submitError,
  };
}
