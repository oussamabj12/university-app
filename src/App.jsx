import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx";
import Footer from "./components/Footer.jsx";
import student1 from "./assets/student1.jpg";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.jpg";
import student4 from "./assets/student4.jpg";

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

  // null = aucun étudiant sélectionné (mode ajout)
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // Le formulaire est caché au départ
  const [formulaireVisible, setFormulaireVisible] = useState(false);

  // Clic sur le bouton « + Ajouter un étudiant »
    // Bouton du haut : affiche le formulaire s'il est caché, le masque s'il est affiché
  function basculerFormulaire() {
    if (formulaireVisible) {
      fermerFormulaire();
    } else {
      setEtudiantAModifier(null);
      setFormulaireVisible(true);
    }
  }

  // Fermer le formulaire (Annuler ou après enregistrement)
  function fermerFormulaire() {
    setEtudiantAModifier(null);
    setFormulaireVisible(false);
  }

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
    fermerFormulaire();
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
    if (etudiantAModifier && etudiantAModifier.id === id) {
      fermerFormulaire();
    }
  }
   function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setFormulaireVisible(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enregistrerModification(donnees) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiant, ...donnees }
          : etudiant
      )
    );
    fermerFormulaire();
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
      </div>
     <div className="add-bar">
        <button
          className={formulaireVisible ? "btn-add btn-hide" : "btn-add"}
          onClick={basculerFormulaire}
        >
          {formulaireVisible ? "Masquer le formulaire" : "+ Ajouter un étudiant"}
        </button>
      </div>
      {formulaireVisible && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "ajout"}
          onAjouterEtudiant={ajouterEtudiant}
          onModifierEtudiant={enregistrerModification}
          etudiantAModifier={etudiantAModifier}
          onAnnuler={fermerFormulaire}
        />
      )}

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
  );}

export default App;