import { create, deleteIt, getIt } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allItems = await getIt();

  return (
    <main className="container">
      <header className="header">
        <h1>Annonces</h1>
        <p className="subtitle"></p>
      </header>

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
                <form action={deleteIt}>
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
