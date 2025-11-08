import { Hono } from 'hono';
import { etag } from 'hono/etag';

const app = new Hono();

const foo = Bun.file('src/users.json');

app.use(
  '*',
  etag({
    weak: true, // default: false (use weak ETags)
  })
);

app.get('/', async (c) => {
  const res = await foo.json();
  return c.json(res);
});

export default app;
