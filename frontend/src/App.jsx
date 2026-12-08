
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";

import Landing from "./pages/Landing/Landing";
import Home from "./pages/Home";
import getCurrentUser from "./features/getCurrentUser";
import { setUserdata } from "./redux/userSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getCurrentUser();
        dispatch(setUserdata(data));
      } catch (error) {
        console.error("Unable to restore the current session:", error);
        dispatch(setUserdata(null));
      }
    };

    getUser();
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
