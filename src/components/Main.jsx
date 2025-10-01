import { useNavigate } from "react-router-dom";
import Header from "./Header.jsx";
import "./Main.css";
// import AddressLookup from "./AddressLookup";

function Main() {
  const navigate = useNavigate();
  return (
    <>
      <Header />
      <div className="container">
        <div className="mainButton" onClick={() => { navigate("/MapPage"); }}>
          <button className="mainTitle">화면 이동</button>
        </div>
      </div>
      {/* <AddressLookup /> */}
    </>
  );
}

export default Main;
