// GoogleSuccess.jsx

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const GoogleSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const verifyLogin = async () => {
      try {
        // optional: backend se user verify kar lo
        await axios.get("http://localhost:3000/auth/user/getdata", {
          withCredentials: true,
        });

        navigate("/user/home");
      } catch (err) {
        console.log(err);
        navigate("/login");
      }
    };

    verifyLogin();
  }, [navigate]);

  return <h1>Logging you in...</h1>;
};

export default GoogleSuccess;