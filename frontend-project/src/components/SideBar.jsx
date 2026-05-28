import { useNavigate }
from "react-router-dom";

export default function SideBar() {

  const navigate =
  useNavigate();

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate("/");
  };

  return (

    <div>

      <button onClick={logout}>
        Logout
      </button>

    </div>
  );
}