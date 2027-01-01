# Basic Node.js HTTP Server

A simple HTTP server built using **Node.js** and its native HTTP and filesystem modules. The project demonstrates how to handle incoming HTTP requests, implement basic URL routing, and serve HTML files directly from the filesystem.

## Features

- Creates an HTTP server using Node.js's native `http` module.
- Handles incoming HTTP requests.
- Implements basic URL-based routing.
- Serves HTML pages using the native filesystem API.
- Returns a custom 404 page for unrecognised routes.
- Uses asynchronous file operations with Promises and `async/await`.

## Routes

| Route | Page served |
|---|---|
| `/` | `index.html` |
| `/about` | `about.html` |
| `/contact-me` | `contact-me.html` |
| Any unrecognised route | `404.html` |

## Technologies

- JavaScript (ES Modules)
- Node.js
- Native Node.js `http` module
- Native Node.js `fs/promises` module
- HTML

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

### Running the server

Start the server using:

```bash
node src/index.js
```

Alternatively, use Node's watch mode during development:

```bash
node --watch src/index.js
```

Open your browser and navigate to:

```text
http://localhost:8080
```

You can also visit `/about` and `/contact-me` to access the other pages.

## Learning Objectives

This project was built as part of my introduction to Node.js. It provided practical experience with:

- Understanding the HTTP request-response cycle.
- Working with Node.js's built-in modules.
- Handling asynchronous filesystem operations.
- Implementing basic server-side routing.
- Understanding HTTP response headers and status codes.

## Acknowledgements

Built as part of [The Odin Project](https://www.theodinproject.com/) NodeJS curriculum.