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
  await fetch(`${url}/todos/${id}`, {
    method: 'DELETE',
  });
}
