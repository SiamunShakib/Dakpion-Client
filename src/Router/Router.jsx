import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import AddService from "../Pages/AddService";
import ServiceDetails from "../Pages/ServiceDetails";


const Router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts, 
    children: [
        {
            index: true,
            loader: () => fetch('http://localhost:3000/services'),
            Component: Home,
        },
        {
          path: '/addService',
          Component: AddService
        },
        {
          path: '/services/:id',
          Component: ServiceDetails,
          loader: ({params}) => fetch(`http://localhost:3000/services/${params.id}`),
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
