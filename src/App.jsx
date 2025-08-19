import { useReducer } from "react";

const emptyData = {
  name: "",
  surname: "",
  city: "",
  address: "",
  pin: "",
};

const reducer = (data, action) => {
  return { ...data, [action.type]: action.val };
};

function App() {
  const [state, dispatch] = useReducer(reducer, emptyData);

  return (
    <>
      <h1>Hello</h1>
      <br />
      <input
        onChange={(e) => dispatch({ val: e.target.value, type: "name" })}
        type="text"
        name="name"
        id="name"
        placeholder="name"
      />
      <br />
      <br />
      <input
        onChange={(e) => dispatch({ val: e.target.value, type: "surname" })}
        type="text"
        name="surname"
        id="surname"
        placeholder="surname"
      />
      <br />
      <br />
      <input
        onChange={(e) => dispatch({ val: e.target.value, type: "city" })}
        type="text"
        name="city"
        id="city"
        placeholder="city"
      />
      <br />
      <br />
      <input
        onChange={(e) => dispatch({ val: e.target.value, type: "address" })}
        type="text"
        name="address"
        id="address"
        placeholder="address"
      />
      <br />
      <br />
      <input
        onChange={(e) => dispatch({ val: e.target.value, type: "pin" })}
        type="text"
        name="pin"
        id="pin"
        placeholder="pin"
      />
      <br />
      <br />
      <button
        onClick={() => {
          console.log(state);
        }}
      >
        Add details
      </button>
      <br />
      <br />
      <ul>
        <li>name : {state.name}</li>
        <li>surname : {state.surname}</li>
        <li>city : {state.city}</li>
        <li>address : {state.address}</li>
        <li>pin : {state.pin}</li>
      </ul>
    </>
  );
}

export default App;
