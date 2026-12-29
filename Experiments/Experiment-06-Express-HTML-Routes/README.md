# Experiment 6: Express.js Server Serving HTML Files via `fs`

## Objective
Create an Express.js server that serves separate HTML files using Node.js's `fs` module for `/`, `/about`, and `/contact` routes (plus a `404` page).

## Folder Structure
```text
Experiment-06-Express-HTML-Routes/
├── views/
│   ├── home.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── server.js
├── package.json
└── README.md
```

## How to Run
```bash
npm install
npm start
```
Visit:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
