import { Hono } from 'hono';
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';
import type { TodoRow, Todo } from '../types';
import { cors } from 'hono/cors';

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.use(
  '/*',
  cors({
    origin: (origin, c) => {
      return c.env.CORS_ORIGIN;
    },
  })
);

const toTodoResponse = (row: TodoRow): Todo => ({
  ...row,
  completed: row.completed === 1,
});

const createTodoSchema = z.object({
  title: z.string().trim().min(1),
});

const updateTodoSchema = z.object({
  completed: z.boolean().transform((v) => (v ? 1 : 0)),
});

const todoParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

app.get('/todos', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM todos'
  ).all<TodoRow>();

  return c.json(results.map(toTodoResponse));
});

app.post('/todos', zValidator('json', createTodoSchema), async (c) => {
  const { title } = c.req.valid('json');

  const created = await c.env.DB.prepare(
    'INSERT INTO todos (title) VALUES (?) RETURNING *'
  )
    .bind(title)
    .first<TodoRow>();

  if (!created) {
    return c.json({ error: 'failed to create todo' }, 500);
  }

  return c.json(toTodoResponse(created), 201);
});

app.delete('/todos/:id', zValidator('param', todoParamSchema), async (c) => {
  const { id } = c.req.valid('param');
  const { meta } = await c.env.DB.prepare('DELETE FROM todos WHERE id = ?')
    .bind(id)
    .run();

  if (meta.changes === 0) {
    return c.json({ error: 'todo not found' }, 404);
  }

  return c.body(null, 204);
});

app.put(
  '/todos/:id',
  zValidator('param', todoParamSchema),
  zValidator('json', updateTodoSchema),
  async (c) => {
    const { id } = c.req.valid('param');
    const { completed } = c.req.valid('json');

    const { meta } = await c.env.DB.prepare(
      'UPDATE todos SET completed = ? WHERE id = ?'
    )
      .bind(completed, id)
      .run();

    if (meta.changes === 0) {
      return c.json({ error: 'todo not found' }, 404);
    }

    return c.body(null, 204);
  }
);

export default app;
