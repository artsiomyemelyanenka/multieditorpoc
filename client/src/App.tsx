
import './App.css'
import { useSocket } from './hooks/useSocket';

function App() {
  const _socket = useSocket();
  return (
    <>
    <h1>Editor</h1>
    </>
  )
}

export default App
