# JavaScript Project Template

A reusable starter template for vanilla JavaScript projects, built around Webpack.

## Features

- Webpack development and production configurations.
- HTML processing with `html-webpack-plugin`.
- CSS handling with `style-loader` and `css-loader`.
- ESLint and Prettier for code quality and formatting.
- Preconfigured project structure and npm scripts.

## Getting Started

Create a new repository using GitHub's **Use this template** option.

Clone your new repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Known Issues

`npm audit` currently reports 8 vulnerabilities (3 moderate and 5 high), originating from transitive dependencies of `html-webpack-plugin`, including `html-minifier-terser`, `css-what` and `domutils`.

These dependencies are currently under investigation for compatibility and security updates. Avoid blindly applying `npm audit fix --force`, as it may introduce breaking dependency changes.

## Notes

This repository is intended as a starting point for personal JavaScript projects. It can be modified and extended as needed.