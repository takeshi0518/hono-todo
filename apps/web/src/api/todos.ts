import type { Todo } from '../../../api/types';

const url = import.meta.env.VITE_API_URL;

export async function getTodosList(): Promise<Todo[]> {
  const response = await fetch(`${url}/todos`);

  if (!response.ok) {
    throw new Error(`todoの取得に失敗しました: ${response.status}`);
  }

  return response.json();
}

export async function addTodo(title: string): Promise<Todo> {
  const response = await fetch(`${url}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error(`todoの登録に失敗しました: ${response.status}`);
  }

  return response.json();
}

export async function deleteTodo(id: number): Promise<void> {
  const response = await fetch(`${url}/todos/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`todoの削除に失敗しました: ${response.status}`);
  }
}

export async function updateTodo(
  id: number,
  completed: boolean
): Promise<void> {
  const response = await fetch(`${url}/todos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ completed }),
  });

  if (!response.ok) {
    throw new Error(`todoの更新に失敗しました: ${response.status}`);
  }
}
