import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import Root from "../Layout/Root";
import About from "../pages/About";
import Login from "../Components/Login";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <div><h1>This is Error Pages</h1></div>,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/About',
                Component: About
            },
            {
                path: '/login',
                Component: Login
            }
        ]
    },
]);
export default router