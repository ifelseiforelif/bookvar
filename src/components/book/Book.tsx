import { useParams, useSearchParams, useLoaderData } from "react-router-dom";
import type { BookType } from "../../types/BookType";
import styles from "../book/BookList.module.css";
export default function Book() {
  //?title=test&author=bob
  const book: BookType = useLoaderData();
  //const [query] = useSearchParams(); //query params
  // /3
  //const { id } = useParams<{ id?: string }>();
  //const name = query.get("title");
  return (
    <div>
      {/* Book {id ?? "-"} {name ?? "-"} */}
      <div className={styles.card} key={book.ISBN ?? book.title}>
        <img
          src={book.img || "https://via.placeholder.com/300x400"}
          alt={book.title}
          className={styles.image}
        />

        <h3 className={styles.title}>{book.title}</h3>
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
    </div>
  );
}
