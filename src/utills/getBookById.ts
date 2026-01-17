async function getBookById({ id }: { id: string }) {
  const response = await fetch(
    import.meta.env.VITE_URL_SERVER + "/books/" + Number(id)
  );
  return response.json();
}
export default getBookById;
