import type { Todo } from '../../../api/types';

const url = import.meta.env.VITE_API_URL;

export async function getTodosList(): Promise<Todo[]> {
  const response = await fetch(`${url}/todos`);

  if (!response.ok) {
    throw new Error(`todoの取得に失敗しました: ${response.status}`);
  }

  return response.json();
}
