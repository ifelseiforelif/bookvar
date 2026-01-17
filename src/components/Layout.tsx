import { NavLink, Outlet } from "react-router-dom";
import style from "../App.module.css";
export default function Layout() {
  return (
    <div>
      <header>
        <p>Ваш улюблений магазин книг</p>
        <div className={style.logo}></div>
      </header>
      <nav
        style={{
          display: "flex",
          gap: 20,
          justifyContent: "center",
        }}
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/book/10">Book params</NavLink>
        <NavLink to="/book?title=test&author=bob">Book query params</NavLink>
      </nav>
      <Outlet></Outlet>
      <footer>
        <p>© {new Date().getFullYear()} Book-варик. Усі права захищені.</p>
      </footer>
    </div>
  );
}
