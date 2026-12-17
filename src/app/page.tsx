import { createItem, deleteItem, getItems } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allItems = await getItems();

  return (
    <main className="container">
      <header className="header">
        <h1>Annonces</h1>
        <p className="subtitle"></p>
      </header>

      <section className="card" style={{ marginBottom: "1.5rem" }}>
        <form className="form" action={create}>
          <input
            className="input"
            type="text"
            name="title"
            placeholder="Titre..."
            required
          />
          <input
            className="input"
            type="text"
            name="description"
            placeholder="Description..."
          />
          <button className="btn btn-primary" type="submit">
            Ajouter
          </button>
        </form>
      </section>

      {allItems.length > 0 ? (
        <ul className="book-list">
          {allItems.map((item) => (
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
                <form action={deleteItem}>
                  <input type="hidden" name="id" value={item.id} />
                  <button className="btn btn-danger" type="submit">
                    Supprimer
                  </button>
                </form>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">Aucun élément enregistré pour le moment.</p>
      )}
    </main>
  );
}
