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
    <div>
      <div>
        <h1>Hono Todo</h1>
        <TodoForm isSubmit={isSubmit} onSubmit={createTodo} />
        {submitError && <div>{submitError}</div>}
        <TodoList
          todos={todos}
          isLoading={isLoading}
          todoError={todoError}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      </div>
    </div>
  );
}

export default App;
