
# 55. React Overview
## Learning Objective:
- What is React?
- Why React was created?
- What problems React solves?
- Basic Concepts: Components, Virtual DOM & SPA

## What is React?
- JavaScript Library created by Facebook (Meta)
- Built for User Interfaces
- Uses Reusable Components (Navbar, Sidebar, Card, Footer)

### Structure:
  - HTML (Grey Structure)
  - CSS (Designing/ Paint) 
  - JS (Make Building Functional)
  - React (Enhanced UI)

## Why React Was Created?
Challenges in Vanilla JS:
- Large sope
- Repetitive code
- Manual DOM updates
- Difficult maintenance

## React Solutions:
- Reusable components
- Fast UI updates
- Easy maintenance

## History of React:
- Created by Facebook (Meta) in 2013
- Open-Source Technology
- Trusted by Global Platforms: **Netflix, Airbnb, WhatsApp Web, Discord**
- Boosts Performance & Developer Productivity

## Component-Based Architecture:
- UI Broken into Independent Components
- **Examples**: Navbar, Hero Section, Product Cards, Footer

## Virtual DOM:
The Virtual DOM (VDOM) is a lightweight, in-memory representation of the user interface (UI) that React keeps in JavaScript to track changes and sync them efficiently with the browser's real DOM.

- **Virtual DOM**: In-memory JavaScript tree of UI elements.
- **Real DOM**: Browser's live tree of HTML nodes.

## Single Page Application (SPA):
- **Traditional App**: Full page reload on every link click.
- **SPA**: Renders dynamic content on a single page without reloading.
> Result: Ultra-smooth, desktop-like user experience.

## Why Companies Choose React?
- High Performance & Fast Speed
- Code Reusability
- Easy Mantenarce
- Massive Ecosystem & Ready-Made Libraries

<br>
<br>

# 56. React vs Vanilla JS
## Lecture Agenda:
- Understanding Vanilla JavaScript
- Exploring React core concepts
- Comparing Vanilla JS vs React

## Vanilla JS:
- Plain JavaScmpt without external libraries or frameworks.
- Directly manipulates HTML and CSS elements.

## Cooking Analogy:
### Vanilla JS:
- Preparing every raw ingredient manually from scratch.
- Ideal for small, simple portfolio websites.
- Becomes difficult to maintain as application complexity grows.

### React:
- Assembling pre-packaged, ready-to-use ingredients efficiently.

## Problems with Vanilla JavaScript:
- Imperative programming requiring step-by-step DOM updates.
- Repetitive code across multiple UI elements.
- Difficult to Manage in Larger Applications.
- Poor UI component reusability.

## React Core Advantages:
- Declarative programming focused on desired UI output.
- Reusable components.
- Built on JS library.
- High code reusability across projects.

## Core Philosophical Difference:
- **Vanilla JS**: Imperative - Instructs, HOW to update the DOM step-by-step.
- **React**: Declarative - Specifies, WHAT the UI should look like based on state.

## React Core Advantages:
- Built on JS library
- Reusable components
- Declarative programming focused on desired UI output
- High reusability of code across project

## Purpose to create React:
- Less Code
- Fast UI Updates
- Reuse Components
- Better Performance

## React vs Vanilla JS:
- **DOM Updates**: Virtual DOM (React) vs Manual Real DOM (Vanilla JS)
- **Codebase Size**: Less Code (Reat) vs Verbose Code (Vanilla JS)
- **Maintenance**: Easy Maintainability (React) vs Hard to Maintain (Vanilla JS)
- **Reusability**: High Component Reusability (React) vs Low Reusability (Vanilla JS)

## When to Use React:
- Complex dashboards and admin panels
- Large e-commerce platforms
- Scalable social media platforms like Facebook and Instagram

## Key Interview Takeaways:
```
Is React a pmgramming language?
No, it is a JavaScript UI library.

Does React replace JS?
No, React depends directly on JS.

Can we Build Something without React?
Yes, we can.
```

<br>
<br>

# 57. Project Setup Part 1
## Lecture Agenda & Obj ectives:
- Create 1st project with the help of react
- What is Node.js?
- What is npm?
- Create a React Project using Vite

## Introduction
- Simple HTML/JS apps run directly in browser
- React needs a build environment (Node. js)

## What is Node.js?
- Node.Js is an environment which Runs JS outside the browser.
- Enables local development server.
- Comes packaged with npm.

## Why React Needs Node.js?
- To install React
- To create Project
- To compile Project Files
- To run Development Server

## What is npm?
> npm is a Node Package Manager, which installs libraries (React, Vite, etc.).

## What is Vite (Bundler or Build Tool)
- Vite is a JavaScript "Bundler/ Build Tool" that helps developers build modern web applications quickly and efficiently.
- Vite is also known for its speed and performance, and used by default for React project templates and Vue.
- Vite is developed by Evan You, the creator of Vue.js.

## How to create a React Project:
```
npm create vite@latest
```

- Project name:
my-react-app

- Select a frarnework: React

- Select a variant: JavaScript

- Which linter to: ESLint

- Add Vite DevTooIs? No

- Install with npn and start now? No

- To change directory
```
cd my-react-app
```
- To create nod_modules folder
```
npm install
```

- To run local development server
```
npm run dev
```

<br>
<br>

# 58. Project Setup Part 2
See "react" folder  in "Full Stack Development with MERN".

## What is package.json?
package.json is an identity card for our project.

<br>
<br>

# 59. React Project Structure
See "react" folder  in "Full Stack Development with MERN".

We create the following folders in order to work on our project:
- **assets**: Images, icons, CSS (This folder is already created by vite)
- **components**: Reusable UI
- **pages**: Screen-level components
- **hooks**: Custom React hooks
- **services**: API calls
- **utils**: Helper functions

## Pages vs Components (Easy understanding):
- **pages** are rooms (Home.jsx | About.jsx | Profile.jsx | Logni.jsx) 
- **components** are furniture `<Navbar /> , <Button /> , <Input /> , <Card />`
- **assets** are decorations (icons, images)
- **utils** are tools

## How to manage Folder Structure?
- Easier for teams to maintain the code.
> Large projects group files by "feature" instead of "type".

## Feature-based Structure:
```
src/
  features/
    auth/
      Login.jsx
      Signup.jsx
      authAPI.jsx
    products/
      ProductList.jsx
      ProductCard.jsx
```

## Suggestions:
- Meaningful names
- Small components
- Avoid duplicate code
- Keep related files together
- One responsibility per file

<br>
<br>

# 60. Installing TailwindCSS In React Project
See "react" folder  in "Full Stack Development with MERN".

## What is Tailwind
- Utility-first CSS framework
- No need to write custom CSS for most styling
- Build responsive UIs faster
- Highly customizablel

## Difference b/w CSS and TailwindCSS
### CSS:
```
.button {
  background-color: blue;
  color: white;
  padding: 10px;
  border-radius: 8px;
}
```

### TailwindCSS:
```
<button className="bg-blue-500 text—white p-3 rounded">
  Login
</button>
```

## Step 1: Installation of TailwindCSS thru CLI
```
npm install tailwindcss @tailwindcss/vite
```
```
npm uninstall tailwindcss @tailwindcss/vite
```

> After installation, check **node_modules** folder and **package.json** file. You will find the **tailwindcss** folder in node_modules and tailwindcss in the dependencies of package.json file.

## Step 2: Configuration of TailwindCSS with Vite
Open **vite.config.js** file and add the followings:

```
import tailwindcss from "@tailwindcss/vite"
```

```
plugins: [
  tailwindcss(),
]
```


## Step 3: Import TailwindCSS

Import TailwindCSS in src/index.css file.

```
@import "tailwindcss";
```

## Step 4: Restart the Server
Whenever we change something in "vite.config.js" file, we have to restart the server:

```
npm run dev
```
<br>
<br>

# 61. JSX Syntax Part 1
## What is JSX?
- JSX is JavaScript XML.
- JSX produces React “elements”.
- It is a syntax extension for JavaScript.
- We can write HTML-like markup directly inside JavaScript files.


## What is XML?
- XML (Extensible Markup Language) is a text-based markup language and file format for storing, structuring, and sharing data in a way that both humans and software can read.

## JSX Rule No. 1 (Fragmentation)
> Fregments are "empty tags", if we want to return multiple tags, we use fregmentation:

```
<>
This is a fregment
</>

<React.Fragment>
This is also a fregment
</React.Fragment>
```


**Wrong approach**: 2+ elements cannot be returned without `<div>`
```
return (
  <h1>Hello</h1>
  <p>Welcome</p>
)
```

**Correct approach**: Multiple elements can be returned in a `<div>`
```
return (
  <div>
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
)
```
**Better Way**: Instead of `<div>`, React provides Fragmentation (<> </>)
```
return (
  <>
    <h1>He110</h1>
    <p>Welcome</p>
  </>
)
```

## JSX Rule No. 2 (Self Closing Tag)
Close every tag properly.
`<img />, <br />, <input />, <hr />`

## JSX Rule No. 3 (camelCase)
We use camelCase in JSX:

- **HTML**: onclick, tabindex, readonly
- **JSX**: onClick, tabIndex, readonly

## JSX Rule No. 4 (Embedding JS Expressions inside JSX)
We use variable name in `{}`:

```
const name ="Ali";
<h1>Hello {name}</h1>
```

## JSX Rule No. 5 (class and href)
- **HTML**: `<div class="box">`
- **JSX**: `<div className="box">`

- **HTML**: `href="#"`
- **JSX**: `href="/"`


## JSX Rule No. 6 (JSX Comments)

- **HTML**: `<!-- Hello Students -->`
- **JSX**: `{/* Hello Students */}`


## JSX Rule No. 7 (JSX Attributes)
```
<input 
  type="text"
  placeholder="Enter Name"
/>

<img 
  src="Logo.png"
  alt="Logo"
/>
```

<br>
<br>

# 62. JSX Syntax Part 2
## Ternary Operators
See "react" folder  in "Full Stack Development with MERN\react\my-react-app\App.jsx".

> Syntax: Condition ? truePart : falsePart
```
function App() {
  const isLoggedIn = true;

return (
    <>
      <div>
      {isLoggedIn ? <p>Login successful</p> : <p>Invalid user</p>}

      </div>
    </>
)
}
```

<br>
<br>

# 63. Components Basics
## What is a Component?
A component is a reusable piece of code, and its name must be in PascalCase.

- **Purpose**: Can be used multiple times.
- **Example**: Header, Footer, Navbar etc.

## Functional Component
A "functional component" is simply a JavaScript function which returns JSX.

## Component Snippets with Shortcuts
- rfc (react function component)
- rfce (react function component export)
- rafce (react arrow function component export)
- rcc (react class component)
- rce (react class component export)

<br>
<br>

# 64. Props Part 1
## Props (Properties):
- In Props, we pass the value from Parent Component to Child Component:
- Parent Component -> Child Component

<br>

- **Purpose**: To make component reusable
- **Props follow**: One way data flow

- **Without Props**: We have to write the code like this.
```
<h1>Sajid</h1>
<h1>Huzaifa</h1>
<h1>Hamza</h1>
```

## Props are Read-Only
- Props are read-only snapshots in time: every render receives a new version of props.
- You can’t change props. When you need interactivity, you’ll need to set state.
- Props are read-only value (We can't update the value from Child component)

## Props Data Types
- String: `name="Sajid"`
- Number: `age={40}` (number should be in `{}`)
- Boolean
- Array
- Object
- Function
- JSX

## Destructuring the Props
See the file (Students.jsx & App.jsx)

## Default Props
See the files (Students.jsx & App.jsx)

<br>
<br>

# 65. Props Part 2
### Learning Objective:
- Children Props
- Props Drilling (Solution: Context API or Redux)

## What is Children Prop?
- React automatically provides a special prop called **children**.

- It contains everything written between the **opening** and **closing** tags of a component.

- Example: See "Card.jsx" file.

## What is Props Drilling?
- Passing the same prop through multiple components just to reach a deeply nested component.

- The user object is passed through every component.

- Example: See "App.jsx", "Parent.jsx", "Child.jsx" & "GrandChild.jsx"

```
App -> Parent -> Child -> GrandChild
```

### Props Drilling Problems
- Too much repeated code
- Hard to maintain
- Difficult to understand
- Every intermediate component receives unnecessary props

### Props Drilling Solution (Later in Leacture No. 79)
- context API
- Redux

<br>
<br>

# 66. State Basics
See the files (Count.jsx, SetName.jsx, Toggle.jsx, Counter.jsx & App.jsx)

## React Hooks
- React hooks are **special functions** in React.

- They allow functional components to use features like:
  - State
  - Lifecycle methods
  - Context
  - References

## Basic React Hooks
### useState()
Used to create and manage state (data) in a component.

`const [count, setCount] = useState(0);`

### useEffect()
Used to perform side effects such as API calls, timers, and updating the document title.

`useEffect(() => { console.log("Hello"); }, [dependencies]);`

### useContext()
Used to access shared data from Context without passing props through every component.

`const theme = useContext(ThemeContext);`

### useRef()
Used to store a value or access a DOM element without causing a re-render.	

`const inputRef = useRef(null);`

## Additional React Hooks
### useMemo()
Used to remember the result of a calculation and avoid unnecessary recalculations.

`const result = useMemo(() => a + b, [a, b]);`

### useCallback()
Used to remember a function between renders unless its dependencies change.

`const handleClick = useCallback(() => { console.log("Hi"); }, [dependencies]);`

### useReducer()
Used to manage complex state using actions and a reducer function.

`const [state, dispatch] = useReducer(reducer, initialState);`

## 3. Custom Hooks
### Custom Hook
A user-created JavaScript function that uses React Hook to reuse component's logic.

`const [theme, setTheme] = useTheme();`

> Note: useTheme() is an example of a custom Hook, not a built-in React Hook.

```
Q. Whan a state is changed in a component, is that component re-rendered?

Ans: Yes, all functions, arrays, objects and variables are re-defined.
```

## React Hooks - Summary
```
1. useState
Managing component data

2. useEffect
API calls and side effects

3. useContext
Global state management

4. useRef
DOM access and references

5. useMemo
Performance optimization

6. useCallback
Function optimization

7. useReducer
Complex state management
```

<br>
<br>

# 67. State with Objects
See the files (UpdateObj.jsx & App.jsx)

<br>
<br>

# 68. State Lifting
- Parnet component can pass props to child component (parent can update child's state).

- But, child component cannot pass props to its parent component (child cannot update parent's state).

- The concept of State Lifting is to share data between components.

- How to centralize state for better coordination.

## Why we need Sate Lifting
- There may be a chance that there are two components depending on each other.

- The Button (CounterButton.jsx) updating only its own value, it's not updating the counter value of other component (CounterDisplay.jsx), becuase they are managing their states inside their own. We solve this problem with "State Lifting".

## Solution (State Lifting)
> We should define state in Parent Component rather than in child component in order to avoid above mentioned problem.

<br>
<br>

# 69. Events in React
### Learning Objective:
- Understanding Events in React
- Defining Event Handlers
- Passing Arguments to Event Handlers
- Understanding Synthetic Events

## Actions Performed by the App in the Real World:
- Display Data to the User
- Capture User Input


## What are the Events?
Events are actions performed by the user.

Followings are the events, which a user can perform:
- Click on the button
- Double-click on the button
- Change in Input field
- Submit the form
- Mouse hover
- Press a specific key

```
HTML Event:

<button onclick="sayHello()">Click Me</button>

Note: We are calling the function here.

```

```
React Event:

<button onClick={sayHello}>Click Me</button>

Note: We just mention ref of the function here.

```
> Important: Function Call & Function Ref both are different thinds.

## Synthetic Event
- Synthetic -> Artificial, Fake
- React wraps browser events into SyntheticEvent.

## Why Synthetic Events are used?
```
Synthetic Event (SyntheticBaseEvent):

const onClickHandler = (event) => {
  console.log(event);
  // We get "SyntheticBaseEvent", we can check in console
  
  console.log(event.target);
  // We get "HTML element", we can check in consloe
  }
  ```

## Common Events
- onClick
- onChange
- onSubmit

<br>
<br>

# 70. Forms Part 1 (Managing Form Data using States)
### Learning Objective:
- Discussing Forms in React
- Understanding Controlled Inputs
- Understanding useState for Form Management
- Understanding onChange, onSubmit, and preventDefault()

## What is Form?
Forms are used to collect user input, such as login, signup, Contact and feedback information.

## HTML Forms vs. React Forms
### HTML Forms:
The DOM is responsible for managing the input values.

### React Forms
The React state is responsible for managing the input values.

## What Is a Controlled Component?
A controlled component is an input element whose value is controlled and managed by React state.

<br>
<br>

# 71. Forms Part 2 (Managing Form Data in Single State)
### Destructuring object (e.target) & Dynamic Field [name]
> We can destructure the object using "e.target"

```
// Destructuring the object through "e.target"

  const onChangeHandler = (e) => {
    const { name, value } = e.target; // NOTE: destructuring object

    console.log(e.target.name); // name="name", name="email", name="course"

    console.log(e.target.value); // we receive actual values here

    setForm({
      ...form,
      [name]: value, // [name] NOTE: dynamically using
    });
  };
  ```

## Form Validations

```
  const onSubmitHandler = (e) => {
    e.preventDefault(); // It prevents page refresh after form submission

    // Form Validations:

    if (!form.name || !form.email || !form.course) {
      alert("Please fill all required fields");
      return;
    }

    alert("Form Submitted Successfully!");
    console.log(form); // we can see the form object in console
  };
  ```

<br>
<br>

# 72. Handling UI States
> We always mention API call in useEffect hook

### Handling Multiple Conditions:

```
// Handling Multiple Conditions:

const HandlingUI = () => {
  const loading = false;
  const error = false;
  const products = ["Laptop", "LED", "Keyboard", "Mouse"];
  // const products = []; // empty array for testing

  // Handling Multiple Conditions:
  if (loading) return <h2>Loading.....</h2>;
  if (error) return <h2>Error loading products.</h2>
  if (products.length === 0) return <h2>No Product Found</h2>
  
  return (
    <>
      <ul>
        {products.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </>
  );
};

export default HandlingUI;
```

<br>
<br>

# 73. useEffect Basics
The core responsibilit of React is to render data or update data to the user.

### What is Side Effect?
- Some other actions which are performed by React are called "Side Effects".

- Side effects are actions other than redering:
  - Fetching data (from the server) / Calling API
  - DOM manipulatin (update title, event listeners etc.)
  - Timers (Intervals)
  - Updating local storage

### useEffect Syntax:
`useEffect(() => { // Side Effect }, [dependencies])`

* useEffect is a Special Function which aspects two parameters:
  1. Arrow function: `() => { // Side Effect }`
  2. Dependency array: `[ ]`

### setTimeout Syntax:
`setTimeout(() => {}, seconds)`

## Cleanup Function
When an Arrow function of useEffect returns another function, this "returned function" is called "Cleanup Function"

```
useEffect(() => {
  // Side Effect

  console.log("Mounted");

  return () => {
    // This is a Cleanup Function

    console.log("Unmounted");
  }
}, []);
```
### Fetch API
> Fetch API alwasy returns a **Promise**
```
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
```

<br>
<br>

# 74. useEffect Use Cases

### Opening and Closing EventListener
Whenever we open (or add) EventListener in useEffect, we have to close (or remove) it in "cleanup function" in order to avoid "Memory Leakage" and "Slow Down the Browser".

```
  // useEffect for handling window's width:

  useEffect(() => {
    const handleResizeW = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResizeW);

    // This is Cleanup Function:
    return () => {
      window.removeEventListener("resize", handleResizeW);
    };

  }, []);

  ```

  ## What is Memory Leakage?
  When we open (or add) EventListener in useEffect, and don't close (or remove) it in "cleanup function", we have to face the problem of "Memory Leakage" which causes to slow down the browser.

<br>
<br>

# 75. API Integration in React
- API is "Application Programable Interface".

## Axios
- Axios is a promise-based JavaScript library.

- It is used to make HTTP requests (GET, POST, PUT, DELETE) to external APIs or backend in React applications.

### Axios - Installation

- Step 1:
`npm install axios` or `npm i axios`

- Step 2:
`import axios from "axios";`

<br>
<br>

# 76. React Router Part 1

### React Router - Installation

- Step 1:
`npm install react-router-dom`

- Step 2:
Update **main.jsx** file:
  - `import { BrowserRouter } from "react-router-dom";`
  - Wrap `<App />` component with `<BrowserRouter>`

```
import { BrowserRouter } from "react-router-dom"; // importing "react-router"

createRoot(document.getElementById("root")).render(
  <StrictMode>

  // wrappnig "react-router"
    <BrowserRouter>
      <App />
    </BrowserRouter>

  </StrictMode>,
);

```
- Step 3: Update **App.jsx** file:
  - `import { Route, Routes, Link } from "react-router-dom"`

### How to import Pages in App.jsx
```
import { Route, Routes, Link } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
```

### How to link Pages in App.jsx
```
return (
    <>
    <div className="min-h-screen bg-gray-200">
        <nav className="bg-blue-600 text-white p-4 flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
    </div>
    </>
  );

```

<br>
<br>

# 77. React Router Part 2

### How to set Active Page Style using NavLink?

```
import { NavLink } from "react-router-dom";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
```

```
function Navbar2() {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200"}`;

  return (
    <>
      <nav className="flex gap-3 p-4 bg-gray-100">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>
        <NavLink to="/contact" className={linkStyle}>
          Contact
        </NavLink>
      </nav>
    </>
  );
}

export default Navbar2;
```

<br>
<br>

# 78. React Router Part 3
### Learning Objective:
- "useParams" and "useSearchParams" for dynamic navigation
- URL parameters and "query strings"

React Router Hook: useSearchParams, query strings:

## What is useParams()
- useParams() is a React Router Hook.
- It is used to get dynamic parameters (dynamic navigation) from the URL.
- It allows to access values such as id, username, or productId from the URL.

```
  const { id } = useParams(); // React Router Hook
  
  // "useParams()" gets parameters from URL
  // "{ id }"	extracts the ID


  const user = users.find((item) => item.id === id);
  
  // "users" is an array of objects.
  // ".find()" is a JavaScript array method.
  // "item" represents each user object during iteration.
  // "item.id === id" checks whether the user's ID matches the ID from the URL.
  // If a match is found, ".find()" returns that "user object".
  // If no match is found, it returns "undefined".
```

```
// :id represents a dynamic URL parameter
<Route path="/users/:id" element={<UserDetails />} />
```

> Remember: useParams( ) returns URL parameters as strings. Therefore, make sure the IDs in your array are also strings, or convert them before comparison.

<br>
<br>

# 79. Context API Basic
### Scenario:
```
- We have a Platform and User "Ali"
- There are Different Components: Navbar, Profile, Dashboards, Setting, Footers etc.
- Target: User's Data should be accessible across all components
```

## Context API (Steps)
1. Create Context
2. Create Provider
3. Consume Context

### Step 1: Create Context
Create a file **UserContext.js** in **src** folder
```
UserContext.js

import { createContext } from "react";
export const UserContext = createContext();
```

### Step 2: Create Provider
> See code in **App.jsx** file

### Step 3: Consume Context
> See code in **Profile.jsx** file


## Difference Between Prop & Context
```
Prop: Data Passing from single component; parent to child
Context API: Complex Data Processing across multiple components

Prop: Mannual Data passing
Context API: No Mannual work for data passing

Pmp: Minimal and simple data passing
Context API: Shared Data Processing
```
> **Important:** Avoid Over-using the Context

### Context API Recommended for the followings:
1. User's information (if user logged in)
2. User's Cart data (in ecommerce platform)
3. Dark theme, Light theme (in a dashboard)

<br>
<br>

# 80. Reusable Components & Patterns
### Topic Brief
- Reusable UI Components
- Props Patterns
- Component Composition
- DRY Principles

### Component Composition
When we use multiple elements in children component, it is called "Component Composition"


### DRY Principles
DRY principle is "Don't Repeat Yourself", we should not repeat a logic if it exists already.

<br>
<br>

# 81. Custom Hooks Part 1
### What is a Custom Hook?
- A custom hook is simply a JavaScript function that uses react hook like useState etc.

- Custome hook's name should be started with "use".

- The custom hook manages its own state.
> Hooks always share their logic, not the states.

### Why we use Custom Hooks?
- The main purpose of custom hook is to avoid repeating and duplicating the code.

- Custom hook let you extract and reuse **stateful logic** across multiple components rather than **state**.

1. Reusability Without Duplication (DRY)
2. Cleaner, More Readable Components
3. Easier Maintenance & Testing
4. Composing Hooks Together: we can build higher-level hooks by combining built-in hooks (useState, useEffect, useRef).

<br>
<br>

# 82. Custom Hooks Part 2
```
Instead of:
const [show, setShow] = useState(false);

Create:
useToogle()
```

```
useToggle:

import { useState } from "react";

const useToggle = (initial = false) => {
  const [value, setValue] = useState(initial);

  const toggle = () => setValue((v) => !v);

  return { value, toggle };
};

export default useToggle;
```

### Seperate Folder for Custome Hook
We creaet a folder **hooks** in **src** folder to manage all custom hooks.

<br>
<br>

# 83. useRef Hook
### What is useRef()?
useRef() is a React Hook that allows us **to store a value** or **access a DOM element** directly without causing a component to re-render when its value changes.

### useRef() Hook Purpose
useRef() is mainly used for two purposes:
1. To access DOM elements (input, button, div, etc.).
2. To store values that should persist between renders without triggering re-renders.

### useRef() Syntax
```
import { useRef } from "react";

const InputRef = useRef(null);

Here:
- useRef() creates a reference.
- InputRef is the reference variable.
- null is its initial value.
- InputRef.current is used to access or update its stored value.

```
> We use useRef() hook inside the useEffect() hook

### Practival Example of useRef()
> When we press the Space button, it stops/ play the video. It is possible thru useRef() for capturing the Space button.

<br>
<br>

# 84. useMemo Hook
- Performance optimization (Cache the value of expensive calculation)
- Used to remember the result of a calculation to avoid unnecessary recalculations.

### useMemo() Syntax
`const result = useMemo(() => a + b, [a, b]);`

<br>
<br>

# 85. useCallback Hook
- Function optimization (Cache a function)
- Used to remember a function between renders unless its dependencies change.


```
Problem:
Whenever we change sayHello(), the <Child /> component will also be re-rendered.

const App = () => {
  const sayHello = () => {
    console.log("Hello");
  };

  return (
    <div>
      <Child onClick={sayHello} />
    </div>
  );
};

export default App;
```

> **Solution**: In order to avoid re-rendering the `<Child />` component, we use useCallback hook.

### useCallback Syntax:
`useCallback(() => { // Code }, [dependencies])`

* useCallback is a Special Function which aspects two parameters:
  1. Arrow function: `() => { // Side Effect }`
  2. Dependency array: `[ ]`

<br>
<br>

# 86. React.memo
- React.memo saves its component from unnecessary re-rendering.

- It works like a security guard and checks the change in the property of specific child component, if yes than re-render otherwise no.

### Wrapping Child Component in React.memo()
```
// Without React.memo (child re-rendering)
// export default Child1;

// With React.memo (child not re-rendering)
export default React.memo(Child1);
```



























<br>
<br>
<br>
<br>
<br>
<br>
<br>

# SOME USEFULE INFORMATION AND CONCEPTS 
## What is Babel?
- Babel is a JavaScript Compiler.
- It transorms (transpiles) JSX code into JS, which is understandable by a browser.

## Difference b/w Library and framework
A library gives you flexibility, while a framework has some rules and regulations.

- **Library**: A toolset that provides specific functionality.
- **Framework**: A complete workshop including all toolsets and guidelines for building apps.

<br>

- React   (Library)   -> Toolset
- Vue     (Framework) -> Workshop
- Angular (Framework) -> Workshop

## What is MVC
React works on MVC (Model View Controller):

- Model:		  Database (Data Layer)
- View:		    Frontend (UI)
- Controller:	Backend (Business Logic Layer)

## Development Build & Production Build
- The "development build" is not optimized.
- To create a "production build", use the following command:
npm run build	(To create a "build" or "production build")

## What is Hooks?
- Hook provides the functionality to amend or update the DOM.
- We can make a stateless component to statefull component.

## React Developer Tools
- The easiest way to debug websites built with React is to install the "React Developer Tools" browser extension.
- "React Developer Tools" is used to inspect React components, edit props and state, and identify performance problems.

## Thunder Client (VSCode extension)
- Thunder Client (Alternative of Postman)
- Thunder Client is a lightweight Rest API Client Ext for VSCode.
- You can test APIs using CLI.

## "use strict"
- We can enable strict mode in JS by using "use strict" keyword.
- It is recommended to enable strict mode while working in React.

## Mutable & Immutable?
- mutate:     change
- mutable:    changeable (state)
- immutable:  unchangeable (props)

## SWC (Speedy Web Complier)
- It is a high-performance JavaScript and TypeScript compiler written in Rust.

- In Vite, JavaScript+SWC (or TypeScript+SWC) is a "project template option" that configures Vite to use "SWC" instead of "Babel" to compile your code.

- Often used as a drop-in replacement for "Babel" compiler to significantly speed up the build process within a Vite project, especially for large applications; essentially providing faster compilation times compared to traditional JavaScript tools.

## Key points about SWC in Vite
- **Faster builds:**
SWC is designed to be significantly faster than traditional compilers like Babel, leading to quicker development and build times. 

- **Rust-based:**
SWC is written in Rust, which allows for efficient memory management and optimized performance. 

- **Integration with Vite:**
Vite seamlessly integrates SWC as a plugin to handle TypeScript and JSX transformations. 

- **Drop-in replacement for Babel:**
Developers can easily switch from Babel to SWC in their Vite projects with minimal configuration changes. 


## Hot Module Replacement (HMR)
**Hot Module Replacement (HMR)** is a development feature that updates modified code in a running application in real time without requiring a full browser page reload.


# Create your own custom shortcut
```
For example, let's assign Ctrl + 3 to Markdown Preview.

1. Open VS Code
2. Press Ctrl + Shift + P
3. Search for Preferences: Open Keyboard Shortcuts
4. Search for Markdown: Open Preview
5. Click the pencil icon next to the command
6. Press your desired shortcut: Ctrl + 3
7. Press Enter
```

<br>
<br>
<br>
<br>
<br>
<br>


## Misc Concepts

**module** = piece of code / chunk (of any language).

A build (of a project) doesn't have any spaces - code is written contineously.

Redux provides the facility of "centerlization of data" by creating Store/ Context.

f