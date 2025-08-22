import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout.jsx";
import Home from "./Components/Home/Home.jsx";
import User from "./Components/User/User.jsx";
import About_Us from "./Components/About_Us/About_Us.jsx";
import Categories from "./Components/Categories/Categories.jsx";
import Courses from "./Components/Courses/Courses.jsx";
import ForgotPassword from "./Components/ForgotPassword/ForgotPassword.jsx";
import Code from "./Components/Code/Code.jsx";
import ResetPassword from "./Components/ResetPassword/ResetPassword.jsx";
import Login from "./Components/Login/Login.jsx";
import Register from "./Components/Register/Register.jsx";
import Cart from "./Components/Cart/Cart.jsx";
import Notifications from "./Components/Notifications/Notifications.jsx";
import NotFound from "./Components/NotFound/NotFound.jsx";
import UserContextProvider from './Context/userContext.jsx';
UserContextProvider
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// const queryClient = new QueryClient();

let x = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Register /> },
      { path: "login", element: <Login /> },
      { path: "home", element: <Home /> },
      { path: "user", element: <User /> },
      { path: "About_Us", element: <About_Us /> },
      { path: "courses", element: <Courses /> },
      { path: "categories", element: <Categories /> },
      { path: "register", element: <Register /> },
      { path: "code", element: <Code /> },
      { path: "resetpassword", element: <ResetPassword /> },
      { path: "forgotpassword", element: <ForgotPassword /> },
      { path: "cart", element: <Cart /> },
      { path: "notifications", element: <Notifications /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
function App() {
  return (
    <>
    <div id="top" className="lg:mt-20 sm:mt-10 bg-white">
      <UserContextProvider>
  {" "}

  <RouterProvider router={x}></RouterProvider>
  
</UserContextProvider>
</div>
    
      
    </>
  );
}

export default App;
