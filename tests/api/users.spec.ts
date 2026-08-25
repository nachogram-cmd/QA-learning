import { test, expect } from '@playwright/test';

// reqres.in is a free mock REST API commonly used for practicing API testing.
test.describe('Users API', () => {
  test('GET /users/2 returns a single user with correct shape', async ({ request }) => {
    const res = await request.get('/users/2');
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.data).toMatchObject({
      id: 2,
      email: expect.stringContaining('@'),
      first_name: expect.any(String),
      last_name: expect.any(String),
    });
  });

  test('GET /users/23 (nonexistent) returns 404', async ({ request }) => {
    const res = await request.get('/users/23');
    expect(res.status()).toBe(404);
  });

  test('GET /users paginated list respects page size', async ({ request }) => {
    const res = await request.get('/users?page=2');
    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.page).toBe(2);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
  });

  test('POST /users creates a resource and echoes submitted fields', async ({ request }) => {
    const payload = { name: 'Nacho', job: 'QA Engineer' };
    const res = await request.post('/users', { data: payload });

    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeDefined();
    expect(body.createdAt).toBeDefined();
  });

  test('PUT /users/2 updates a resource', async ({ request }) => {
    const res = await request.put('/users/2', { data: { job: 'Senior QA Engineer' } });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.job).toBe('Senior QA Engineer');
    expect(body.updatedAt).toBeDefined();
  });

  test('DELETE /users/2 returns 204 with no content', async ({ request }) => {
    const res = await request.delete('/users/2');
    expect(res.status()).toBe(204);
  });

  test('POST /login without password returns 400 with error message', async ({ request }) => {
    const res = await request.post('https://reqres.in/api/login', {
      data: { email: 'peter@klaven' },
    });

    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error).toBeTruthy();
  });
});
