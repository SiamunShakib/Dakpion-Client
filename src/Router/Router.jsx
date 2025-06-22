import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Pages/Home";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import ServiceDetails from "../Pages/ServiceDetails";
import PrivateRoute from "./PrivateRoute";
import AddService from "../Pages/AddService";
import ManageService from "../Pages/ManageService";
import BookedService from "../Pages/BookedService";
import ServiceToDo from "../Pages/ServiceToDo";
import AllServices from "../Pages/AllServices";
import Error from "../Pages/Error";
// import { preinit } from "react-dom";


const Router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts, 
    errorElement: <Error></Error>,
    children: [
        {
            index: true,
            loader: () => fetch('https://dakpion-server.vercel.app/services'),
            Component: Home,
        },
        {
          path: '/addService',
          element: <PrivateRoute><AddService/></PrivateRoute>
        },
        {
          path: '/services/:id',
          element: <PrivateRoute><ServiceDetails/></PrivateRoute>,
          loader: ({params}) => fetch(`https://dakpion-server.vercel.app/services/${params.id}`),
        },
        {
          path: '/allServices',
          loader: () => fetch('https://dakpion-server.vercel.app/services'),
          Component: AllServices,
        },
        {
          path: '/manageService',
          loader: () => fetch('https://dakpion-server.vercel.app/services'),
          element: <PrivateRoute><ManageService/></PrivateRoute>
        },
        {
          path: '/bookedService',
          loader: () => fetch('https://dakpion-server.vercel.app/bookedService'),
          element: <PrivateRoute><BookedService/></PrivateRoute>
        },
        {
          path: '/serviceToDo',
          loader: () => fetch('https://dakpion-server.vercel.app/bookedService'),
          element: <PrivateRoute><ServiceToDo/></PrivateRoute>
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
