import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import Login from "../Pages/Login";


const Router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts, 
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: '/register',
          Component: Register,
        },
        {
          path: '/login',
          Component: Login
                }
    ]
  },
]);

export default Router;
