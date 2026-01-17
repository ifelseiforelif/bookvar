import { NavLink, useLoaderData } from "react-router-dom";
import styles from "./BookList.module.css";
import type { BookType } from "../../types/BookType";

export default function BookList() {
  const data = useLoaderData() as BookType[];

  if (!data || data.length === 0) {
    return <div className={styles.empty}>Book list is empty</div>;
  }

  return (
    <div className={styles.grid}>
      {data.map((book) => (
        <div className={styles.card} key={book.ISBN ?? book.title}>
          <img
            src={book.img || "https://via.placeholder.com/300x400"}
            alt={book.title}
            className={styles.image}
          />

          <h3 className={styles.title}>
            <NavLink to={`/book/${book.id}`}>{book.title}</NavLink>
          </h3>
          <p className={styles.author}>{book.author}</p>

          <p className={styles.description}>
            {book.description || "Опис книги відсутній"}
          </p>

          <div className={styles.meta}>
            <span className={styles.isbn}>ISBN: {book.ISBN}</span>
            <span className={book.isExist ? styles.inStock : styles.outStock}>
              {book.isExist ? "В наявності" : "Немає в наявності"}
            </span>
          </div>

          <div className={styles.footer}>
            <span className={styles.price}>
              {book.price ? `${book.price} грн` : "—"}
            </span>
            <button disabled={!book.isExist}>Buy</button>
          </div>
        </div>
      ))}
    </div>
  );
}
