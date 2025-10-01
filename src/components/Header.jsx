import { useNavigate, Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();

  function navback() {
    navigate(-1);
  }

  return (
    <>
      <div className="ham-imgbox" onClick={navback}>
        <img className="header-back" src="/back.png" alt="뒤로가기 이미지" />
      </div>
      <div className="header-home" onClick={() => { navigate("/MapPage"); }}>
        <img src="/home.png" alt="홈 이미지" />
      </div>
    </>
  );
}

export default Header;
