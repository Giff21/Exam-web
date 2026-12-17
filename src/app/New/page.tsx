import Form from "../components/form/form";
import Navbar from "../components/Navbar/Navbar";

export default function NewPage() {
  return (
    <main className="container">
      <Navbar />
      <header className="header">
        <h1>Ajouter une annonce</h1>
      </header>
      <Form />
    </main>
  );
}
