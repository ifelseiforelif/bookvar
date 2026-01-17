import { createBrowserRouter } from "react-router-dom";
import About from "./components/pages/About";
import BookList from "./components/book/BookList";
import App from "./App";
import Layout from "./components/Layout";
import NotFound from "./components/pages/NotFound";
import Book from "./components/book/Book";
import Error from "./components/pages/Error";
import getBooks from "./utills/getBooks";
import getBooksForMainPage from "./utills/getBooksForMainPage";
import Protected from "./components/pages/Protected";
import Login from "./components/pages/Login";
import getBookById from "./utills/getBookById";
const routes = createBrowserRouter([
  {
    element: <Protected />,
    children: [
      {
        path: "/",
        element: <Layout />,
        errorElement: <Error />,
        children: [
          {
            element: <App />,
            index: true,
            loader: getBooksForMainPage,
          },
          {
            path: "/about",
            element: <About />,
          },
          {
            path: "/books",
            element: <BookList />,
            loader: getBooks,
          },
          {
            path: "/book/:id",
            element: <Book />,
            loader: async ({ params }) => {
              const res = await fetch(
                import.meta.env.VITE_URL_SERVER + "/books/" + Number(params.id)
              );
              return res.json();
            },
          },
          // {
          //   path: "/book/*",
          //   element: <Book />,
          // },
        ],
      },
    ],
    // {
    //   path: "*",
    //   element: <NotFound />,
    // },
  },
  // {
  //   path: "*",
  //   element: <NotFound />,
  // },
  {
    path: "login",
    element: <Login />,
  },
]);
export default routes;
