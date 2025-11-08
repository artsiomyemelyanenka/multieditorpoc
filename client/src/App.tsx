
import './App.css'
import { useSocket } from './hooks/useSocket';

function App() {
  const socket = useSocket();
  console.log(socket);
  return (
    <>
    <h1>Editor</h1>
    </>
  )
}

export default App
