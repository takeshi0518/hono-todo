export type TodoRow = {
  id: number;
  title: string;
  completed: number;
  created_at: string;
};

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
};
