import { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

import Home from "./pages/Home";
import ComponentGenerator from "./pages/ComponentGenerator";
import AdminDashboard from "./pages/AdminDashboard";
import Component from "./pages/Component";
import MyComponents from "./pages/MyComponents";
import Pricing from "./pages/Pricing";

import { setUserData, setAllUsers, setAllComponents } from "./redux/userSlice";

export const ServerUrl = "http://localhost:8000";

const App = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(ServerUrl + "/api/user/currentuser", {
          withCredentials: true,
        });
        dispatch(setUserData(res.data));
        setAuthChecked(true);
      } catch (error) {
        console.log(error);
        dispatch(setUserData(null));
        setAuthChecked(true);
      }
    };
    fetchUser();
  }, []);

  // all users
  useEffect(() => {
    if (!userData) return;
    const fetchAllUsers = async () => {
      try {
        const usersRes = await axios.get(ServerUrl + "/api/user/all-users", {
          withCredentials: true,
        });
        dispatch(setAllUsers(usersRes.data));
        console.log(usersRes.data);
      } catch (error) {
        console.log(error);
        dispatch(setAllUsers(null));
      }
    };

    const fetchAllComponents = async () => {
      try {
        const componentsRes = await axios.get(
          ServerUrl + "/api/component/all-components",
          { withCredentials: true },
        );
        dispatch(setAllComponents(componentsRes.data));
        console.log(componentsRes.data);
      } catch (error) {
        console.log(error);
        dispatch(setAllComponents(null));
      }
    };

    fetchAllUsers();
    fetchAllComponents();
  }, [userData, dispatch]);

  return (
    <>
      {!authChecked && (
        <div
          className="fixed top-0 left-0 w-full h-1 
      bg-[#35ebff] animate-pulse z-50"
        ></div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/component" element={<ComponentGenerator />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/components" element={<Component />} />
        <Route path="/my-components" element={<MyComponents />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </>
  );
};

export default App;
