# #118 REST API (Intermediate)

An in-browser **mock REST API** playground: pick a method, edit the path and
JSON body, send, and inspect the status code and JSON response.

## Features
- Resources: `users` and `products`, seeded with sample records
- Full CRUD via simulated GET / POST / PUT / PATCH / DELETE
- Realistic status codes: 200, 201, 204, 400, 404, 405
- Query filtering (`/api/users?role=admin`), field validation, invalid-JSON errors
- JSON response viewer, request log, docs panel, seed reset
- Data persists in localStorage

## Run
Open `index.html` in any browser (works from `file://`, fully offline).

## Tech
Vanilla HTML/CSS/JS in one file, inline SVG logo, `localStorage` only.

## Honest limits
- **Mock only:** there is no server and no network request. The "API" is a
  JavaScript engine in this page simulating HTTP semantics for learning.
- Data lives only in this browser; clearing site data resets it.

Built by MITHAIGHAR TOUFIQ
