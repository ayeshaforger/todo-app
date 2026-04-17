# Todo App

A simple, minimal todo app built with vanilla HTML, CSS, and JavaScript.

## Features

- Add todos with an optional due date
- Delete individual todos
- Show "No date" when no due date is selected
- Empty input validation: blank todos cannot be added
- Responsive layout, works across different screen sizes

## Tech Stack

- HTML
- CSS
- JavaScript

## What I Learned

This is my second project. The focus was on writing cleaner, more structured JavaScript. Along the way, I learned:

- Event delegation, one listener on the container handling all delete clicks.
- The difference between static and dynamic elements, and when to use direct listeners vs delegation.
- Caching DOM references and querying elements once.
- Using `data-*` attributes to pass data from HTML elements back to JS.
- Why inline `onclick` handlers in HTML are bad practice and how to remove them properly.
- Separating shared CSS into a base class and extending it with specific classes.
