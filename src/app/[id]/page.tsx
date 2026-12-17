import { deleteIt, getItID } from "@/lib/actions";
import Navbar from "../components/Navbar/Navbar";

  export const EditForm = async ({ params }: { params: { id: string } }) => {          
  const id = Number(params.id);
  const items = await getItID(id);
  
  export default async function EditPage({
    params,
  }: {
    params: { id: string };
  }) {
    const titre = items[0]?.title || "";
    const description = items[0]?.description || "";
    const price = items[0]?.price || "";

    return (
      <main className="container">
        <Navbar />
        <header className="header">
          <h1>Vue de l'annonce</h1>
          <p className="subtitle"></p>
        </header>
        {items.map((item) => (
          <li className="book-card" key={item.id}>
            <article
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div>
                <h2 className="book-title">{item.title}</h2>
                {item.description && (
                  <p className="book-summary">{item.description}</p>
                )}
                <p className="book-date">
                  Ajouté le{" "}
                  {new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "long",
                    timeStyle: "short",
                  }).format(item.createdAt)}
                </p>
              </div>
              <form action={deleteIt}>
                <input type="hidden" name="id" value={item.id} />
                <button className="btn btn-danger" type="submit">
                  supprimer
                </button>
              </form>
            </article>
          </li>
        ))}
      </main>
    );
  
