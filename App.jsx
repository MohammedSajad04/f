// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
// import PositivePage from "./PositivePage";
// import NegativePage from "./negativePage";

// function Home() {
//   const [number, setNumber] = useState("");
//   const navigate = useNavigate();
//   const handleAddNumber = () => {
//     const value = Number(number);
//     if (isNaN(value) || number === "") {
//       // alert("Please enter a number!");
//       return;
//     }
//     if (value > 0) {
//       navigate("/positive", { state: { value } });
//     } else if (value < 0) {
//       navigate("/negative", { state: { value } });
//     } else {
//       alert("Zero is neither positive nor negative!");
//     }
//   };
//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Add a Number</h2>
//       <input
//         type="number"
//         value={number}
//         onChange={(e) => setNumber(e.target.value)}
//         placeholder="Enter a number"
//       />
//       <br />
//       <button onClick={handleAddNumber} style={{ marginTop: "10px" }}>
//         Add Number
//       </button>
//     </div>
//   );
// }
// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/positive" element={<PositivePage />} />
//         <Route path="/negative" element={<NegativePage />} />
//       </Routes>
//     </Router>
//   );
// }



// grid 

//   import React, { useState } from "react";

// function App() {
//   const [colors, setColors] = useState(Array(9).fill("white"));
//   const [allRed, setAllRed] = useState(false);

//   const handleBoxClick = (index) => {
//     // If all boxes are red and any box clicked again -> reset to white
//     if (allRed) {
//       setColors(Array(9).fill("white"));
//       setAllRed(false);
//       return;
//     }

//     const newColors = [...colors];
//     newColors[index] = "red";

//     setColors(newColors);

//     // Check if all are red after this click
//     if (newColors.every((c) => c === "red")) {
//       setAllRed(true);
//     }
//   };

//   return (
//     <div
//       style={{
//         width: "300px",
//         height: "300px",
//         margin: "50px auto",
//         border: "2px solid black",
//         display: "grid",
//         gridTemplateColumns: "repeat(3, 1fr)",
//         gridTemplateRows: "repeat(3, 1fr)",
//         gap: "5px",
//         cursor: "pointer",
//       }}
//     >
//       {colors.map((color, i) => (
//         <div
//           key={i}
//           onClick={() => handleBoxClick(i)}
//           style={{
//             backgroundColor: color,
//             border: "1px solid black",
//             width: "100%",
//             height: "100%",
//             transition: "background 0.3s",
//           }}
//         ></div>
//       ))}
//     </div>
//   );
// }
// export default App;

// import React, { useReducer } from "react";

// const initialState = {
//   colors: Array(9).fill("white"),
//   allRed: false,
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "CLICK_BOX": {
//       if (state.allRed) {
//         return { colors: Array(9).fill("white"), allRed: false };
//       }
//       const newColors = [...state.colors];
//       newColors[action.index] = "red";
//       const allRedNow = newColors.every((c) => c === "red");

//       return { colors: newColors, allRed: allRedNow };
//     }

//     default:
//       return state;
//   }
// }

// function App() {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div
//       style={{
//         width: "300px",
//         height: "300px",
//         margin: "50px auto",
//         border: "2px solid black",
//         display: "grid",
//         gridTemplateColumns: "repeat(3, 1fr)",
//         gridTemplateRows: "repeat(3, 1fr)",
//         gap: "5px",
//         cursor: "pointer",
//       }}
//     >
//       {state.colors.map((color, i) => (
//         <div
//           key={i}
//           onClick={() => dispatch({ type: "CLICK_BOX", index: i })}
//           style={{
//             backgroundColor: color,
//             border: "1px solid black",
//             width: "100%",
//             height: "100%",
//             transition: "background 0.3s",
//           }}
//         ></div>
//       ))}
//     </div>
//   );
// }

// export default App;

// traffic light {useState}


// import React, { useState } from "react";

// export default function App() {
//   const [colors, setColors] = useState(["white", "white", "white", "white"]);
//   const active = ["red", "orange", "green", "white"];

//   const handleClick = (i) => {
//     if (i === 3) {
//       setColors(["white", "white", "white", "white"]);
//       return;
//     }

//     const newColors = [...colors];
//     newColors[i] = newColors[i] === active[i] ? "white" : active[i];
//     setColors(newColors);
//   };

//   const box = (bg) => ({
//     width: "100px",
//     height: "100px",
//     backgroundColor: bg,
//     border: "1px solid black",
//     display: "inline-block",
//     // margin: "5px",
//     cursor: "pointer",
//   });

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         marginTop: "50px",
//         flexDirection: "column",
//       }}
//     >
//       {colors.map((color, i) => (
//         <div key={i} onClick={() => handleClick(i)} style={box(color)}></div>
//       ))}
//     </div>
//   );
// }

// traffic light {useReducer}

import React, { useReducer } from "react";

const initialState = ["white", "white", "white", "white"];
const active = ["red", "orange", "green", "white"];

// ---------------- REDUCER ----------------
const reducer = (state, action) => {
  switch (action.type) {
    case "RESET":
      return [...initialState];

    case "TOGGLE":
      return state.map((color, i) =>
        i === action.index ? color === active[i]? "white" : active[i]: color
      );

    default:
      return state;
  }
};
// -----------------------------------------

export default function App() {
  const [colors, dispatch] = useReducer(reducer, initialState);

  const handleClick = (i) => {
    if (i === 3) {
      dispatch({ type: "RESET" });
    } else {
      dispatch({ type: "TOGGLE", index: i });
    }
  };

  const box = (bg) => ({
    width: "100px",
    height: "100px",
    backgroundColor: bg,
    border: "1px solid black",
    display: "inline-block",
    margin: "5px",
    cursor: "pointer",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
        flexDirection: "column",
      }}
    >
      {colors.map((color, i) => (
        <div
          key={i}
          onClick={() => handleClick(i)}
          style={box(color)}
        ></div>
      ))}
    </div>
  );
}


// import React, { createContext, useState, useContext } from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

// // -------------------------------------
// // Create Context
// // -------------------------------------
// const UserContext = createContext();

// // -------------------------------------
// // FORM PAGE
// // -------------------------------------
// function FormPage() {
//   const { users, setUsers } = useContext(UserContext);
//   const navigate = useNavigate();

//   const [inputs, setInputs] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     setInputs({ ...inputs, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let temp = {};
//     if (!inputs.name.trim()) temp.name = "Name required";
//     if (!inputs.email.trim()) temp.email = "Email required";
//     if (!inputs.password.trim()) temp.password = "Password required";

//     setErrors(temp);

//     if (Object.keys(temp).length === 0) {
//       setUsers([...users, inputs]);   // ADD NEW USER TO LIST
//       navigate("/details");           // GO TO NEXT PAGE
//     }
//   };

//   return (
//     <div>
//       <h2>Form Validation</h2>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name:</label><br />
//           <input name="name" value={inputs.name} onChange={handleChange} />
//           {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
//         </div>

//         <div>
//           <label>Email:</label><br />
//           <input name="email" value={inputs.email} onChange={handleChange} />
//           {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
//         </div>

//         <div>
//           <label>Password:</label><br />
//           <input
//             name="password"
//             type="password"
//             value={inputs.password}
//             onChange={handleChange}
//           />
//           {errors.password && (
//             <p style={{ color: "red" }}>{errors.password}</p>
//           )}
//         </div>

//         <button type="submit">Add User</button>
//       </form>
//     </div>
//   );
// }

// // -------------------------------------
// // LIST OF ALL SUBMITTED USERS
// // -------------------------------------
// function DetailsPage() {
//   const { users } = useContext(UserContext);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>All Submitted Users</h2>

//       {users.length === 0 ? (
//         <p>No users submitted yet.</p>
//       ) : (
//         <ul>
//           {users.map((u, index) => (
//             <li key={index}>
//               <b>{index + 1}.</b> {u.name} — {u.email} — {u.password}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// // -------------------------------------
// // MAIN APP (ALL IN ONE FILE)
// // -------------------------------------
// export default function App() {
//   const [users, setUsers] = useState([]); 

//   return (
//     <UserContext.Provider value={{ users, setUsers }}>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<FormPage />} />
//           <Route path="/details" element={<DetailsPage />} />
//         </Routes>
//       </BrowserRouter>
//     </UserContext.Provider>
//   );
// }


// import React, { createContext, useState, useContext } from "react";
// import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

// // Create Context
// const NumberContext = createContext();

// // ----------------------
// // MAIN INPUT PAGE
// // ----------------------
// function NumberPage() {
//   const { setCurrentNumber, numbers, setNumbers } = useContext(NumberContext);
//   const [value, setValue] = useState("");
//   const navigate = useNavigate();

//   const checkNumber = () => {
//     const num = Number(value);

//     setCurrentNumber(num);                 // store the current number
//     setNumbers([...numbers, num]);         // add to main list

//     if (num > 0) navigate("/positive");
//     else navigate("/negative");
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Enter a Number</h2>

//       <input
//         type="number"
//         value={value}
//         onChange={(e) => setValue(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={checkNumber}>Check</button>
//     </div>
//   );
// }

// // ----------------------
// // POSITIVE PAGE (only positive numbers list)
// // ----------------------
// function PositivePage() {
//   const { currentNumber, numbers } = useContext(NumberContext);

//   const positiveList = numbers.filter((n) => n > 0);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Positive Number 👍</h2>
//       <p>You entered: <b>{currentNumber}</b></p>

//       <h3>Positive Numbers List:</h3>
//       <ul>
//         {positiveList.map((n, i) => (
//           <li key={i}>{n}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // ----------------------
// // NEGATIVE PAGE (only negative numbers list)
// // ----------------------
// function NegativePage() {
//   const { currentNumber, numbers } = useContext(NumberContext);

//   const negativeList = numbers.filter((n) => n < 0);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Negative Number 👎</h2>
//       <p>You entered: <b>{currentNumber}</b></p>

//       <h3>Negative Numbers List:</h3>
//       <ul>
//         {negativeList.map((n, i) => (
//           <li key={i}>{n}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // ----------------------
// // MAIN APP (Everything Here)
// // ----------------------
// export default function App() {
//   const [currentNumber, setCurrentNumber] = useState(null);
//   const [numbers, setNumbers] = useState([]);

//   return (
//     <NumberContext.Provider
//       value={{ currentNumber, setCurrentNumber, numbers, setNumbers }}
//     >
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<NumberPage />} />
//           <Route path="/positive" element={<PositivePage />} />
//           <Route path="/negative" element={<NegativePage />} />
//         </Routes>
//       </BrowserRouter>
//     </NumberContext.Provider>
//   );
// }


// import React, { useReducer } from "react";
// function reducer(state, action) {
//   switch (action.type) {
//     case "SET_COLOR":
//       return { ...state, bgColor: action.payload };
//     default:
//       return state;
//   }
// }
// export default function App() {
//   const [state, dispatch] = useReducer(reducer, {
//     bgColor: "white",
//   });
//   const handleChange = (e) => {
//     dispatch({
//       type: "SET_COLOR",
//       payload: e.target.value, 
//     });
//   };
//   return (
//     <div style={{ background: state.bgColor, height: "100vh",
//         padding: 20, transition: "0.3s",
//       }}>
//       <h2>change background</h2>

//       <input type="text" placeholder="Type color like 'red' or '#ff00ff'"
//         onChange={handleChange} />
//     </div>
//   );
// }


// import React, { useState } from "react";

// export default function App() {
//   const [bgColor, setBgColor] = useState("white");

//   const handleChange = (e) => {
//     setBgColor(e.target.value); // direct update using state
//   };

//   return (
//     <div
//       style={{
//         background: bgColor,
//         height: "100vh",
//         padding: 20,
//         transition: "0.3s",
//       }}
//     >
//       <h2>Type a color name to change background</h2>

//       <input
//         type="text"
//         placeholder="Type 'red' or '#ff00ff' etc"
//         onChange={handleChange}
//       />
//     </div>
//   );
// }



// todo usestate


// import React, { useState } from "react";

// export default function App() {
//   const [input, setInput] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   const handleAdd = () => {
//     if (!input.trim()) return;

//     if (editIndex !== null) {
//       // Update todo
//       const updated = [...todos];
//       updated[editIndex] = input;
//       setTodos(updated);
//       setEditIndex(null);
//     } else {
//       // Add todo
//       setTodos([...todos, input]);
//     }

//     setInput("");
//   };

//   const handleEdit = (i) => {
//     setInput(todos[i]);
//     setEditIndex(i);
//   };

//   const handleDelete = (i) => {
//     setTodos(todos.filter((_, index) => index !== i));
//   };

//   return (
//     <div>
//       <h2>Todo App (useState)</h2>
//       <input value={input} onChange={(e) => setInput(e.target.value)}
//         placeholder="Enter todo"/>
//       <button onClick={handleAdd}>
//         {editIndex !== null ? "Update" : "Add"}
//       </button>
//       <ul>
//         {todos.map((todo, i) => (
//           <li key={i}>
//             {todo}{" "}
//             <button onClick={() => handleEdit(i)}>Edit</button>{" "}
//             <button onClick={() => handleDelete(i)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


// import React, { useReducer, useState } from "react";

// const initialState = [];

// function reducer(state, action) {
//   switch (action.type) {
//     case "ADD":
//       return [...state, action.payload];

//     case "DELETE":
//       return state.filter((_, index) => index !== action.index);

//     case "EDIT":
//       const updated = [...state];
//       updated[action.index] = action.payload;
//       return updated;

//     default:
//       return state;
//   }
// }

// export default function App() {
//   const [state, dispatch] = useReducer(reducer, initialState);
//   const [input, setInput] = useState("");
//   const [editIndex, setEditIndex] = useState(null);

//   const handleAdd = () => {
//     if (!input.trim()) return;

//     if (editIndex !== null) {
//       dispatch({ type: "EDIT", index: editIndex, payload: input });
//       setEditIndex(null);
//     } else {
//       dispatch({ type: "ADD", payload: input });
//     }

//     setInput("");
//   };

//   const handleEdit = (i) => {
//     setInput(state[i]);
//     setEditIndex(i);
//   };

//   return (
//     <div>
//       <h2>Todo App (useReducer)</h2>

//       <input
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         placeholder="Enter todo"
//       />

//       <button onClick={handleAdd}>
//         {editIndex !== null ? "Update" : "Add"}
//       </button>

//       <ul>
//         {state.map((todo, i) => (
//           <li key={i}>
//             {todo}{" "}
//             <button onClick={() => handleEdit(i)}>Edit</button>{" "}
//             <button onClick={() => dispatch({ type: "DELETE", index: i })}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


