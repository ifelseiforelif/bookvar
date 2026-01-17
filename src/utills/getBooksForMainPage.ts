async function getBooksForMainPage() {
  const response = await fetch(
    import.meta.env.VITE_URL_SERVER + "/books?_limit=3"
  );
  return response.json();
}
export default getBooksForMainPage;
