import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

// The following imports are related to my components:
import { useEffect, useState } from "react";
import Home from "./Pages/Home";
import Login from "./Components/Login";
import Hello from "./Components/Hello";
import Welcome from "./Components/Welcome";
import Notification from "./Components/Notification";
import FruitList from "./Components/FruitList";
import Children from "./Components/Children";
import Student from "./Components/Students";
import Parent from "./Components/Parent";
import Count from "./Components/Count";
import SetName from "./Components/SetName";
import Toggle from "./Components/Toggle";
import Counter from "./Components/Counter";
import UpdateObj from "./Components/UpdateObj";
import Grade from "./Components/Grade";
import CounterDisplay from "./Components/CounterDisplay";
import CounterButton from "./Components/CounterButton";
import SayGreetings from "./Components/SayGreetings";
import SynthEvent from "./Components/SynthEvent";
import ChangeInput from "./Components/ChangeInput";
import Form1 from "./Components/Form1";
import Form2 from "./Components/Form2";
import HandlingUI from "./Components/HandlingUI";
import SideEffect from "./Components/SideEffect";
import ResizeWindow from "./Components/ResizeWindow";
import IntegerateApi from "./Components/IntegerateApi";
import Navbar1 from "./Components/Navbar1";
import Navbar2 from "./Components/Navbar2";
import RouterUsers from "./Pages/RouterUsers";
import RouterProducts from "./Pages/RouterProducts";

// 79. Context API Basic:
// Step 2: Create Provider (UserContext):
import { UserContext } from "./context/UserContext";
import Home1 from "./Pages/Home1";

// 80. Reusable Components & Patterns:
import Button from "./Components/Button";
import Card from "./Components/Card";
import ProductCard from "./Components/ProductCard";
import ITProducts from "./Components/ITProducts";

// 81. Custom Hooks Part 1:
// Step 2: Create Provider (ThemeContext)
import Counter1 from "./Components/Counter1";
import Dashboard from "./Pages/Dashboard";
import ThemeProvider from "./context/ThemeContext";

// 83. useRef Hook:
import InputActiveRef from "./Components/InputActiveRef";
import ClickRef from "./Components/ClickRef";
import InputPrevRef from "./Components/InputPrevRef";

// 84. useMemo Hook:
import FactorialMemo from "./Components/FactorialMemo"
import ExpCalcMemo from "./Components/ExpCalcMemo";

// 85. useCallback Hook:
import IncrCallback from "./Components/IncrCallback";

// 86. React.memo
import ChildMemo from "./Components/ChildMemo";






function App() {
  // Passing Props (Student Details) from Parent to Child:
  let names = ["Sajid", "Huzaifa", "Hamza"];
  let age = [40, 19, 12];
  let city = ["Dubai", "Islamabad", "Karachi"];

  // 65. Props Part 2: Prop Drilling
  const studentName = "Muhammd Sajid";

  // 68. State Lifting
  // We are managing state in this Parent component (App.jsx) rather than managing in a child component (CounterButton.jsx), due to state lifting:
  const [count, setCount] = useState(0);

  // 79. Context API Basic:
  // Step 2: Create Provider (UserContext):
  const user = { studentName: "Hamza", class: "V" };

  return (
    <>
      {/* <Home /> */}
      {/* ======================================== */}
      {/* <Login /> */}
      {/* ======================================== */}
      {/* <Hello /> */}
      {/* ======================================== */}
      {/* <Welcome /> */}
      {/* ======================================== */}
      {/* <Notification /> */}
      {/* ======================================== */}
      {/* <FruitList/> */}
      {/* ======================================== */}
      {/* Children Props: */}
      {/* <Children>
        <h1>I'm Children Prop of h1 tag</h1>
        <h2>I'm Children Prop of h2 tag</h2>
        <p>I'm Children Prop of paragraph tag</p>
      </Children> */}
      {/* ======================================== */}
      {/* Passing Props (Student Details) from Parent to Child: */}
      {/* Desctructuring Props & Default value of Props */}
      {/* <Student name={names[0]} age={age[0]} city={city[0]} />
      <br />
      <Student name={names[1]} age={age[1]} city={city[1]} />
      <br />
      <Student name={names[2]} age={age[2]} city={city[2]} /> */}
      {/* ======================================== */}
      {/* 65. Props Part 2: Prop Drilling: */}
      {/* <h1 className="text-4xl flex font-bold justify-center">
        App Component: Prop Drilling
      </h1>
      <Parent studentName={studentName} /> */}
      {/* ======================================== */}
      {/* 66. State Basics: */}
      {/* Updating the DOM with useState: */}
      {/* <Count/> */}
      {/* ======================================== */}
      {/* Setting Name in Input Field with useState: */}
      {/* <SetName/> */}
      {/* ======================================== */}
      {/* Toggle Button for Dark & Light Mode: */}
      {/* <Toggle/> */}
      {/* ======================================== */}
      {/* Counter with Increment, Decrement & Reset Buttons: */}
      {/* <Counter /> */}
      {/* ======================================== */}
      {/* 67. State with Objects: Update object, nested object & array */}
      {/* <UpdateObj /> */}
      {/* ======================================== */}
      {/* Grading System with Nested Ternary Operator: */}
      {/* <Grade /> */}
      {/* ======================================== */}
      {/* 68. State Lifting */}
      {/* Button updating only its own value, it's not updating the counter value of
      other component (CounterDisplay.jsx) becuase they are managing their
      states inside their own. We solve this problem with "State Lifting". */}
      {/* <CounterDisplay count={count} /> */}
      {/* <CounterButton setCount={setCount} /> */}
      {/* ======================================== */}
      {/* 69. Events in React */}
      {/* <SayGreetings/> */}
      {/* <SynthEvent/> */}
      {/* ======================================== */}
      {/* 70. Forms Part 1 */}
      {/* <ChangeInput/> */}
      {/* <Form1 /> */}
      {/* ======================================== */}
      {/* 71. Forms Part 2 */}
      {/* <Form2 /> */}
      {/* ======================================== */}
      {/* 72. Handling UI States */}
      {/* <HandlingUI /> */}
      {/* ======================================== */}
      {/* 73. useEffect Basics */}
      {/* <SideEffect /> */}
      {/* ======================================== */}
      {/* 74. useEffect Use Cases */}
      {/* <ResizeWindow /> */}
      {/* ======================================== */}
      {/* 75. API Integration in React */}
      {/* <IntegerateApi /> */}
      {/* ======================================== */}
      {/* 76. React Router Part 1 */}
      {/* <Navbar1 /> */}
      {/* ======================================== */}
      {/* 77. React Router Part 2 */}
      {/* <Navbar2 /> */}
      {/* ======================================== */}
      {/* 78. React Router Part 3 */}
      {/* React Router Hook: useParams() */}
      {/* <RouterUsers /> */}
      {/* React Router Hook: useSearchParams, query strings: */}
      {/* <RouterProducts /> */}
      {/* ======================================== */}
      {/* 79. Context API Basic: */}
      {/* Step 2: Create Provider (UserContext): */}
      {/* <UserContext.Provider value={user}>
        <Home1 />
      </UserContext.Provider> */}
      {/* ======================================== */}
      {/* 80. Reusable Components & Patterns */}

      {/* Reusable Button */}
      {/* <Button text="Save"/> <br /> */}
      {/* <Button text="Delete" color="gray"/> */}

      {/* 80. Reusable Components & Patterns */}
      {/* This is a "children" component in which we are using "componnt composition" */}
      {/* <Card title="80. Reusable Components & Patterns">
        <h2 className="text-lg font-bold">Topic Brief</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Reusable UI Components</li>
          <li>Props Patterns</li>
          <li>Component Composition</li>
          <li>DRY Principles</li>
        </ul>
        <br />
        <h2 className="text-2xl font-bold">Component Composition</h2>
        <p>When we use multiple elements in children component, it is called "Component Composition"</p>
        <br />
        <h2 className="text-2xl font-bold">DRY Principles</h2>
        <p>DRY principle is "Don't Repeat Yourself", we should not repeat a logic if it exists already.  </p>
      </Card> */}

      {/* 80. Reusable Components & Patterns */}
      {/* <ITProducts /> // NOT SHOWING */}
      {/* ======================================== */}
      {/* 81. Custom Hooks Part 1 */}
      {/* Custom hooks manage their own states: */}
      {/* <Counter1 />
      <Counter1 />
      <Counter1 /> */}
      {/* ======================================== */}
      {/* 81. Custom Hooks Part 2 */}
      {/* Step 2: Create Provider (ThemeContext)/ 
          Step 3: Consume Context (ThemeContext) */}
      {/* Dashboard will be embeded as a children */}
      {/* <ThemeProvider>
        <Dashboard />
      </ThemeProvider> */}
      {/* ======================================== */}
      {/* 83. useRef Hook: */}
      {/* <h1 className="text-4xl p-4 text-blue-600 font-bold">useRef Hook Examples</h1>
      <InputActiveRef />
      <ClickRef />
      <InputPrevRef /> */}
      {/* ======================================== */}
      {/* 84. useMemo Hook */}
      {/* <FactorialMemo /> */}
      {/* <ExpCalcMemo /> */}
      {/* 85. useCallback Hook */}
      {/* <IncrCallback /> */}
      {/* ======================================== */}
      {/* 86. React.memo */}
      {/* <ChildMemo /> */}
      
    </>
  );
}

export default App;
