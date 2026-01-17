import styleBook from "./components/book/BookList.module.css";
import { useLoaderData } from "react-router-dom";
import type { BookType } from "./types/BookType";
function App() {
  const data: BookType[] = useLoaderData();
  return (
    <>
      {data.length > 0 ? (
        <div className={styleBook.grid}>
          {data.map((book) => (
            <div className={styleBook.card} key={book.ISBN ?? book.title}>
              <img
                src={book.img || "https://via.placeholder.com/300x400"}
                alt={book.title}
                className={styleBook.image}
              />

              <h3 className={styleBook.title}>{book.title}</h3>
              <p className={styleBook.author}>{book.author}</p>

              <p className={styleBook.description}>
                {book.description || "Опис книги відсутній"}
              </p>

              <div className={styleBook.meta}>
                <span className={styleBook.isbn}>ISBN: {book.ISBN}</span>
                <span
                  className={
                    book.isExist ? styleBook.inStock : styleBook.outStock
                  }
                >
                  {book.isExist ? "В наявності" : "Немає в наявності"}
                </span>
              </div>

              <div className={styleBook.footer}>
                <span className={styleBook.price}>
                  {book.price ? `${book.price} грн` : "—"}
                </span>
                <button>Детально</button>
                <button disabled={!book.isExist}>Купити</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        ""
      )}
    </>
  );
}

export default App;
