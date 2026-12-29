# Assignment 1: Product Management REST API

## Objective
Create a complete Product Management REST API using **Node.js** and **Express.js** with full CRUD functionality and category filtering.

## Product Data Fields
- `id` (Number)
- `name` (String)
- `category` (String)
- `price` (Number)
- `quantity` (Number)

## Routes
| Method | Route | Operation |
| :--- | :--- | :--- |
| `GET` | `/products` | Display all products |
| `GET` | `/products/:id` | Display a particular product |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/:id` | Update an existing product |
| `DELETE` | `/products/:id` | Delete a product |
| `GET` | `/products/category/:category` | Filter products by category |

## How to Run
```bash
npm install
npm start
```

## Sample Requests
```bash
curl http://localhost:3000/products
curl http://localhost:3000/products/1
curl http://localhost:3000/products/category/Electronics
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Mechanical Keyboard","category":"Electronics","price":4200,"quantity":12}'
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":62000}'
curl -X DELETE http://localhost:3000/products/2
```
