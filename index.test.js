// index.test.js
const request = require('supertest');
const express = require('express');
const app = require('./index'); // Import the Express app

describe('Express REST API', () => {
  // Test root route
  test('GET / should return Hello World', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hello World' });
  });

  // Test GET /items
  test('GET /items should return all items', async () => {
    const response = await request(app).get('/items');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // Test POST /items
  test('POST /items should create a new item', async () => {
    const newItem = { name: 'Tablet', description: 'Portable tablet device' };
    const response = await request(app)
      .post('/items')
      .send(newItem)
      .set('Content-Type', 'application/json');
    expect(response.status).toBe(201);
    expect(response.body).toMatchObject(newItem);
    expect(response.body.id).toBeDefined();
  });

  // Test POST /items with invalid data
  test('POST /items with invalid data should return 400', async () => {
    const response = await request(app)
      .post('/items')
      .send({ name: '' })
      .set('Content-Type', 'application/json');
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Name and description are required and must be strings' });
  });

  // Test GET /items/:id
  test('GET /items/:id should return an item', async () => {
    const newItem = { name: 'Camera', description: 'High-resolution camera' };
    const postResponse = await request(app)
      .post('/items')
      .send(newItem)
      .set('Content-Type', 'application/json');
    const id = postResponse.body.id;
    const response = await request(app).get(`/items/${id}`);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject(newItem);
  });

  // Test GET /items/:id with invalid ID
  test('GET /items/:id with invalid ID should return 400', async () => {
    const response = await request(app).get('/items/abc');
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid ID format' });
  });

  // Test PUT /items/:id
  test('PUT /items/:id should update an item', async () => {
    const newItem = { name: 'Tablet', description: 'Portable tablet device' };
    const postResponse = await request(app)
      .post('/items')
      .send(newItem)
      .set('Content-Type', 'application/json');
    const id = postResponse.body.id;
    const updatedItem = { name: 'Updated Tablet', description: 'Enhanced tablet' };
    const response = await request(app)
      .put(`/items/${id}`)
      .send(updatedItem)
      .set('Content-Type', 'application/json');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id, ...updatedItem });
  });

  // Test DELETE /items/:id
  test('DELETE /items/:id should delete an item', async () => {
    const newItem = { name: 'Tablet', description: 'Portable tablet device' };
    const postResponse = await request(app)
      .post('/items')
      .send(newItem)
      .set('Content-Type', 'application/json');
    const id = postResponse.body.id;
    const response = await request(app).delete(`/items/${id}`);
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id, ...newItem });
  });

  // Test 404 for invalid route
  test('Invalid route should return 404', async () => {
    const response = await request(app).get('/invalid');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Route not found' });
  });
});