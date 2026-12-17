import { create } from "@/lib/actions";

export default function Form() {
  return (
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
  );
}
