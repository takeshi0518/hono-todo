import TodoForm from './components/todo-form';
import TodoList from './components/todo-list';
import { useTodos } from './hooks/use-todos';

function App() {
  const {
    createTodo,
    removeTodo,
    toggleTodo,
    todos,
    todoError,
    isLoading,
    isSubmit,
    submitError,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-md px-4 py-8">
        <h1 className="mb-4 text-xl font-bold text-gray-900">Hono Todo</h1>
        <TodoForm isSubmit={isSubmit} onSubmit={createTodo} />
        {submitError && (
          <div className="mt-2 text-sm text-red-600">{submitError}</div>
        )}
        <div className="mt-4">
          <TodoList
            todos={todos}
            isLoading={isLoading}
            todoError={todoError}
            removeTodo={removeTodo}
            toggleTodo={toggleTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
