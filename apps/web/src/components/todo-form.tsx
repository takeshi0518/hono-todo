import { useState } from 'react';

type TodoFormProps = {
  isSubmit: boolean;
  onSubmit: (title: string) => Promise<void>;
};

export default function TodoForm({ isSubmit, onSubmit }: TodoFormProps) {
  const [todoContent, setTodoContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!todoContent.trim()) return;

    await onSubmit(todoContent);
    setTodoContent('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <input
          type="text"
          value={todoContent}
          onChange={(e) => setTodoContent(e.target.value)}
          placeholder="タスクを入力してください"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isSubmit}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          送信
        </button>
      </div>
    </form>
  );
}
