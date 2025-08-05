# Simple REST API with Express.js

This is a REST API built with Express.js for managing items with CRUD operations. It uses an in-memory data store, includes input validation, and handles errors appropriately.

## Setup Instructions

1. **Prerequisites**:

   - Node.js (v14 or higher)
   - npm (Node Package Manager)

2. **Installation**:

   - Clone or download this repository.
   - Navigate to the project directory: `cd express-rest-api`.
   - Initialize the project: `npm init -y`.
   - Install Express.js: `npm install express`.
   - Create `server.js` and paste the provided code.

3. **Running the Application**:
   - Run the server: `node server.js`.
   - The API will be accessible at `http://localhost:3000`.

## API Documentation

### Base URL

`http://localhost:3000`

### Endpoints

1. **GET /**

   - Description: Returns a welcome message.
   - Response: `200 OK`
     ```json
     { "message": "Hello World" }
     ```

2. **GET /items**

   - Description: Retrieves all items.
   - Response: `200 OK`
     ```json
     [
       { "id": 1, "name": "Laptop", "description": "High-performance laptop" },
       { "id": 2, "name": "Phone", "description": "Smartphone with 5G" }
     ]
     ```

3. **GET /items/:id**

   - Description: Retrieves an item by ID.
   - Example: `GET /items/1`
   - Response: `200 OK`
     ```json
     { "id": 1, "name": "Laptop", "description": "High-performance laptop" }
     ```
   - Errors:
     - `400 Bad Request`: `{ "error": "Invalid ID format" }`
     - `404 Not Found`: `{ "error": "Item not found" }`

4. **POST /items**

   - Description: Creates a new item.
   - Request Body:
     ```json
     { "name": "Tablet", "description": "Portable tablet device" }
     ```
   - Response: `201 Created`
     ```json
     { "id": 3, "name": "Tablet", "description": "Portable tablet device" }
     ```
   - Error: `400 Bad Request`
     ```json
     { "error": "Name and description are required and must be strings" }
     ```

5. **PUT /items/:id**

   - Description: Updates an item by ID.
   - Example: `PUT /items/1`
   - Request Body:
     ```json
     { "name": "Updated Laptop", "description": "Enhanced laptop" }
     ```
   - Response: `200 OK`
     ```json
     { "id": 1, "name": "Updated Laptop", "description": "Enhanced laptop" }
     ```
   - Errors:
     - `400 Bad Request`: `{ "error": "Name and description are required and must be strings" }`
     - `404 Not Found`: `{ "error": "Item not found" }`

6. **DELETE /items/:id**

   - Description: Deletes an item by ID.
   - Example: `DELETE /items/1`
   - Response: `200 OK`
     ```json
     { "id": 1, "name": "Laptop", "description": "High-performance laptop" }
     ```
   - Errors:
     - `400 Bad Request`: `{ "error": "Invalid ID format" }`
     - `404 Not Found`: `{ "error": "Item not found" }`

7. **Invalid Routes**
   - Response: `404 Not Found`
     ```json
     { "error": "Route not found" }
     ```

## Testing with Postman

1. **Setup**:

   - Install Postman (download from [postman.com](https://www.postman.com)).
   - Start the server: `node server.js`.

2. **Example Requests**:
   - **GET All Items**:
     - URL: `http://localhost:3000/items`
     - Method: GET
     - Expected Response: List of items (see GET /items response).
   - **GET Single Item**:
     - URL: `http://localhost:3000/items/1`
     - Method: GET
     - Expected Response: Single item or 404 error.
   - **POST Create Item**:
     - URL: `http://localhost:3000/items`
     - Method: POST
     - Headers: `Content-Type: application/json`
     - Body (raw JSON):
       ```json
       { "name": "Tablet", "description": "Portable tablet device" }
       ```
     - Expected Response: Created item or 400 error.
   - **PUT Update Item**:
     - URL: `http://localhost:3000/items/1`
     - Method: PUT
     - Headers: `Content-Type: application/json`
     - Body (raw JSON):
       ```json
       { "name": "Updated Laptop", "description": "Enhanced laptop" }
       ```
     - Expected Response: Updated item or 400/404 error.
   - **DELETE Item**:
     - URL: `http://localhost:3000/items/1`
     - Method: DELETE
     - Expected Response: Deleted item or 404 error.

## Notes

- The API uses an in-memory array, so data is reset on server restart.
- Input validation ensures `name` and `description` are non-empty strings.
- For production, consider adding a database (e.g., PostgreSQL) and authentication.
