import React from "react";
import {
    createBrowserRouter,


} from "react-router";
import Root from "./Root";
import Home from "./Components/pages/Home";
import About from "./Components/pages/About";
import Gallery from "./Components/pages/Gallery";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        // errorElement: <ErrorPage></ErrorPage>,

        children: [
            {
                index: true,
                path: "/",
                Component: Home
            },
            {
                path:"about",
                Component: About
            },
            {
                path:"membership",
                element: <h1>This is Membership</h1>
            },
            {
                path:"events",
                element: <h1>This is Event</h1>
            },
            {
                path:"gallary",
                Component: Gallery
            }
        ]
    }
])