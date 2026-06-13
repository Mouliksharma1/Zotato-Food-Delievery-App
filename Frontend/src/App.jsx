import { useState, useEffect } from "react";
import AppRoutes from "./Routes/AppRoutes";
import Loader from "./pages/Loader";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Show loader for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return <AppRoutes />;
};

export default App;