import { useState } from "react";
import "./StudentForm.css";
import defaultImage from "../assets/student1.jpg";

function StudentForm({
  onAjouterEtudiant,
  onModifierEtudiant,
  etudiantAModifier,
  onAnnuler,
}) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(
    etudiantAModifier?.filiere || "Génie Logiciel et Systèmes d'Information"
  );
  const [anneeEtude, setAnneeEtude] = useState(
    etudiantAModifier?.anneeEtude || "1ère année"
  );
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function handleImageChange(e) {
    const fichier = e.target.files[0];
    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (nom.trim() === "") {
      nouvellesErreurs.nom = "Le nom est obligatoire.";
    }
    if (prenom.trim() === "") {
      nouvellesErreurs.prenom = "Le prénom est obligatoire.";
    }
    if (email.trim() === "") {
      nouvellesErreurs.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nouvellesErreurs.email = "L'email n'est pas valide.";
    }
    if (telephone.trim() === "") {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire.";
    }

    setErreurs(nouvellesErreurs);

    
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault(); // empêche le rechargement de la page

    if (!validerFormulaire()) {
      return; // erreurs : on arrête
    }

    const donnees = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere,
      anneeEtude,
      groupe: groupe.trim(),
      ville: ville.trim(),
      image: image || defaultImage,
    };

    if (etudiantAModifier) {
      onModifierEtudiant(donnees);
    } else {
      onAjouterEtudiant(donnees);
      // on vide le formulaire après un ajout
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setGroupe("");
      setVille("");
      setImage("");
      e.target.reset();
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>{etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}</h2>

      <div className="form-group">
        <label htmlFor="prenom">Prénom *</label>
        <input
          type="text"
          id="prenom"
          name="prenom"
          placeholder="Ex : Slim"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
        {erreurs.prenom && <p className="error">{erreurs.prenom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="nom">Nom *</label>
        <input
          type="text"
          id="nom"
          name="nom"
          placeholder="Ex : Boubaker"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        {erreurs.nom && <p className="error">{erreurs.nom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="exemple@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {erreurs.email && <p className="error">{erreurs.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="telephone">Téléphone *</label>
        <input
          type="tel"
          id="telephone"
          name="telephone"
          placeholder="+216 99 999 999"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        {erreurs.telephone && <p className="error">{erreurs.telephone}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="filiere">Filière</label>
        <select
          id="filiere"
          name="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          <option value="Génie Logiciel et Systèmes d'Information">
            Génie Logiciel et Systèmes d'Information
          </option>
          <option value="Licence Computer Science">Licence Computer Science</option>
          <option value="Licence Business Computing">Licence Business Computing</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="anneeEtude">Année d'étude</label>
        <select
          id="anneeEtude"
          name="anneeEtude"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
        >
          <option value="1ère année">1ère année</option>
          <option value="2ème année">2ème année</option>
          <option value="3ème année">3ème année</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="groupe">Groupe</label>
        <input
          type="text"
          id="groupe"
          name="groupe"
          placeholder="Ex : GLSI 2"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="ville">Ville</label>
        <input
          type="text"
          id="ville"
          name="ville"
          placeholder="Ex : Mahdia"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Photo</label>
        <input
          type="file"
          id="image"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
        />
        {image && <img src={image} alt="Aperçu" className="preview" />}
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          {etudiantAModifier ? "Enregistrer les modifications" : "Ajouter"}
        </button>
        {etudiantAModifier && (
          <button type="button" className="btn-cancel" onClick={onAnnuler}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;