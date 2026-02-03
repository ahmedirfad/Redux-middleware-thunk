import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, incrementAsync } from "./redux/actions";

function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>Redux Thunk Counter</h2>

      <h1>{count}</h1>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>

      <br /><br />

      <button onClick={() => dispatch(incrementAsync())}>
        Async + (2s)
      </button>
    </div>
  );
}

export default App;
