import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import student1 from "./assets/student1.jpg";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.jpg";
import student4 from "./assets/student4.jpg";
import student5 from "./assets/student5.jpg";

function App() {
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      prenom: "Sarra",
      nom: "Trabelsi",
      email: "sarra.trabelsi@gmail.com",
      telephone: "+216 22 345 678",
      filiere: "Licence Computer Science",
      anneeEtude: "1ère année",
      groupe: "LCS 1",
      ville: "Sousse",
      image: student1,
    },
    {
      id: 2,
      prenom: "Slim",
      nom: "Boubaker",
      email: "slimboubaker@gmail.com",
      telephone: "+216 99 999 999",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: student2,
    },
    {
      id: 3,
      prenom: "Mariem",
      nom: "Khalfallah",
      email: "mariem.khalfallah@gmail.com",
      telephone: "+216 27 567 890",
      filiere: "Licence Business Computing",
      anneeEtude: "2ème année",
      groupe: "LBC 2",
      image: student3,
    },
    {
      id: 4,
      prenom: "Nour",
      nom: "Gharbi",
      email: "nour.gharbi@gmail.com",
      telephone: "+216 55 123 456",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 1",
      ville: "Monastir",
      image: student4,
    },
  ]);

  const [recherche, setRecherche] = useState("");

  function ajouterEtudiant() {
    const nouvelEtudiant = {
      id: Date.now(),
      prenom: "sondess",
      nom: "Ben Salem",
      email: "yassine.bensalem@gmail.com",
      telephone: "+216 44 444 444",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 1",
      ville: "Sfax",
      image: student5,
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, nouvelEtudiant]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Saisir le nouveau prénom :");

    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id
            ? { ...etudiant, prenom: nouveauPrenom.trim() }
            : etudiant
        )
      );
    }
  }

  const texte = recherche.toLowerCase();
  const etudiantsFiltres = etudiants.filter(
    (etudiant) =>
      etudiant.filiere.toLowerCase().includes(texte) ||
      etudiant.nom.toLowerCase().includes(texte) ||
      etudiant.prenom.toLowerCase().includes(texte)
  );

  return (
    <div className="container">
      <Header />
      <Navbar />

      <div className="actions">
        <input
          type="text"
          className="search"
          placeholder="Rechercher par filière, nom ou prénom..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button className="btn-add" onClick={ajouterEtudiant}>
          + Ajouter un étudiant
        </button>
      </div>

      <main className="students">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}

        {etudiantsFiltres.length === 0 && (
          <p className="empty">Aucun étudiant trouvé.</p>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;