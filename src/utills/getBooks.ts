async function getBooks() {
  const response = await fetch(import.meta.env.VITE_URL_SERVER + "/books");
  return response.json();
}
export default getBooks;
