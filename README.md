

# Interactive Task Management Board

## Overview

This project is a simple task management board built using React. It follows the Kanban board concept where tasks are organized into three different stages: **To Do**, **In Progress**, and **Completed**.

The main goal of this project was to practice implementing drag-and-drop functionality using **dnd-kit** while creating a clean and responsive user interface with **Tailwind CSS**.

---

## Features

* Three task columns:

  * 📝 To Do
  * 🚀 In Progress
  * ✅ Completed
* 10 sample tasks with unique IDs
* Drag and drop tasks within the same column
* Move tasks between different columns
* Displays the total number of tasks in each column
* Responsive layout for desktop and mobile devices
* Clean and simple user interface

---

## Technologies Used

* React
* Vite
* dnd-kit
* Tailwind CSS
* JavaScript (ES6)

---

## Project Structure

```
src/
│
├── components/
│   ├── Board.jsx
│   ├── Column.jsx
│   └── TaskCard.jsx
│
├── data/
│   └── tasks.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/task-management-board.git
```

### Go to the project folder

```bash
cd task-management-board
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

After running the command, open the local URL shown in the terminal (usually http://localhost:5173).

---

## Screenshots

### Main Board

> ![Screenshot of the Task](image.png)


## Learning Outcomes

While building this project, I learned how to:

* Work with React components and state
* Implement drag-and-drop using dnd-kit
* Manage task data across multiple columns
* Build responsive layouts with Tailwind CSS
* Organize a React project into reusable components

---

## Future Improvements

Some features that could be added in the future include:

* Create new tasks
* Edit existing tasks
* Delete tasks
* Save tasks using Local Storage or a database
* Search and filter tasks
* Task priorities and due dates

---

## Author

**Aswin K**

React Developer | Full Stack Student
