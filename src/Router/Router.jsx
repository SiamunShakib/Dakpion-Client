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
import AboutUs from "../Pages/AboutUs";
import TermsOfUse from "../Pages/TemsOfUse";
import PrivacyPolicy from "../Pages/PrivacyPolicy";
import CookiePolicy from "../Pages/CookiePosicy";


const Router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts, 
    errorElement: <Error></Error>,
    children: [
        {
            index: true,
            Component: Home,
        },
        {
          path: '/addService',
          element: <PrivateRoute><AddService/></PrivateRoute>
        },
        {
          path: '/services/:id',
          element: <PrivateRoute><ServiceDetails/></PrivateRoute>,
        },
        {
          path: '/allServices',
          Component: AllServices,
        },
        {
          path: '/manageService',
          element: <PrivateRoute><ManageService/></PrivateRoute>
        },
        {
          path: '/bookedService',
          element: <PrivateRoute><BookedService/></PrivateRoute>
        },
        {
          path: '/serviceToDo',
          element: <PrivateRoute><ServiceToDo/></PrivateRoute>
        },
        {
          path: '/register',
          Component: Register,
        },
        {
          path: '/login',
          Component: Login
        },
        {
          path: '/aboutUs',
          Component: AboutUs
        },
        {
          path: '/temsofUse',
          Component: TermsOfUse
        },
        {
          path:'/privacyPolicy',
          Component: PrivacyPolicy
        },
        {
          path: '/cookiePolicy',
          Component: CookiePolicy
        }

    ]
  },
]);

export default Router;
