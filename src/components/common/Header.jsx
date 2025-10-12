import { useNavigate, Link } from "react-router-dom";
import "../common/Header.css";

function Header() {
  const navigate = useNavigate();

  function navback() {
    navigate(-1);
  }

  return (
    <>
    <div className="header-container" onClick={navback}>
      <div className="header-back">
        <img src="/back.png" alt="뒤로가기 이미지" />
      </div>
      <Link to = "/">
        <div className="header-home" onClick={() => { navigate("/"); }}>
          <img src="/home.png" alt="홈 이미지" />
        </div>
      </Link>
    </div>
    </>
  );
}

export default Header;
