import './App.css'
import { Outlet, ScrollRestoration } from 'react-router-dom';
 

function App() {

  return (
    <>
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}

export default App;
