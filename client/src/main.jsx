import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./Layouts/RootLayout.jsx";
import Home from "./Pages/Home.jsx";
import AddHabits from "./Pages/Habits/AddHabits.jsx";
import MyHabits from "./Pages/Habits/MyHabits.jsx";
import BrowsHabits from "./Pages/Habits/BrowsHabits.jsx";
import Error from "./Components/Error/Error.jsx";
import AuthProvider from "./Provider/AuthProvider.jsx";
import Signup from "./Pages/Auth/Register.jsx";
import Login from "./Pages/Auth/Login.jsx";
import PrivateRoute from "./PrivateRoute/PrivateRoute.jsx";
import HabitDetails from "./Components/Habit/HabitDetails.jsx";
import About from "./Pages/Info/About.jsx";
import HowItWorks from "./Pages/Info/HowItWorks.jsx";
import Pricing from "./Pages/Info/Pricing.jsx";
import Testimonials from "./Pages/Info/Testimonials.jsx";
import Blog from "./Pages/Info/Blog.jsx";
import HabitGuide from "./Pages/Info/HabitGuide.jsx";
import Community from "./Pages/Info/Community.jsx";
import Faqs from "./Pages/Info/Faqs.jsx";
import API_URL from "./apiUrl";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        element: <Navigate to={"/home"}></Navigate>,
      },
      {
        path: "/home",
        loader: () =>
          fetch(`${API_URL}/habits/limited`),
        Component: Home,
      },
      {
        path: "/add-habit",
        element: (
          <PrivateRoute>
            <AddHabits></AddHabits>
          </PrivateRoute>
        ),
      },
      {
        path: "/my-habits",
        loader: ({ params }) =>
          fetch(
            `${API_URL}/habits/${params.id}`
          ),

        element: (
          <PrivateRoute>
            <MyHabits></MyHabits>
          </PrivateRoute>
        ),
      },
      {
        path: "/brows-public-habits",
        loader: () =>
          fetch(`${API_URL}/habits`),
        element: <BrowsHabits></BrowsHabits>,
      },
      {
        path: "/habit-details/:id",
        loader: ({ params }) =>
          fetch(
            `${API_URL}/habits/${params.id}`
          ),

        element: (
          <PrivateRoute>
            <HabitDetails></HabitDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/signup",
        element: <Signup></Signup>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/how-it-works",
        element: <HowItWorks></HowItWorks>,
      },
      {
        path: "/pricing",
        element: <Pricing></Pricing>,
      },
      {
        path: "/testimonials",
        element: <Testimonials></Testimonials>,
      },
      {
        path: "/blog",
        element: <Blog></Blog>,
      },
      {
        path: "/habit-guide",
        element: <HabitGuide></HabitGuide>,
      },
      {
        path: "/community",
        element: <Community></Community>,
      },
      {
        path: "/faqs",
        element: <Faqs></Faqs>,
      },
    ],
  },
  {
    path: "/*",
    element: <Error></Error>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
