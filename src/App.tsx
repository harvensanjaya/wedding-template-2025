import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";
import Home from "./pages";
import CompanyProfile from "./pages/CompanyProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <CompanyProfile />,
  },
  {
    path: "/:slug/:guestSlug?",
    element: <Home />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
