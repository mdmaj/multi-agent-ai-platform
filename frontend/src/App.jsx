import { useEffect } from "react";
import Home from "./pages/Home";
import getCurrentUser from "./features/getCurrentUser";
import { useDispatch } from "react-redux";
import { setUserdata } from "./redux/userSlice";

const App = () => {

  const dispatch=useDispatch()
  useEffect(()=>{
    const getUser = async()=>{

        try {
          const data = await getCurrentUser()
          dispatch(setUserdata(data))
        } catch (error) {
          console.error("Unable to restore the current session:", error)
          dispatch(setUserdata(null))
        }
    }
    getUser()
  },[])
  return (
    <>
    <Home />
    </>
  );
};

export default App;
