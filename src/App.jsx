
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './store/Reducers/counterSlice';

function App() {
  const {value} = useSelector((state)=> state.counter);
  const dispatch = useDispatch();
  

  return (
    <>
      <div>
        <h1>Counte: {value}</h1>

        <button onClick={ ()=> dispatch(increment())}>Increment</button>
        <button onClick={ ()=> dispatch(decrement())}>Decrement</button>
        <button onClick={ ()=> dispatch(incrementByAmount(2))}>Increment By 2</button>
      </div>
    </>
  )
}

export default App
