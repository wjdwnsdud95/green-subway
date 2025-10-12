import './App.css';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import Header from './components/common/Header.jsx';
 

function App() {

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}

export default App;