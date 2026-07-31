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
      <div>
        <input
          type="text"
          value={todoContent}
          onChange={(e) => setTodoContent(e.target.value)}
          placeholder="タスクを入力してください"
        />
        <button type="submit" disabled={isSubmit}>
          送信
        </button>
      </div>
    </form>
  );
}
