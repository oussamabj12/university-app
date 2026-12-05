import { useState } from "react";
import "./StudentCard.css";

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  const ville = etudiant.ville || "Non renseignée";

  function basculerCoordonnees() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img src={etudiant.image} alt="Photo de l'étudiant" className="avatar" />
      <h1>Fiche étudiant</h1>
      <p><strong>Nom &amp; Prénom :</strong> {etudiant.prenom} {etudiant.nom}</p>

      {coordonneesVisibles && (
        <>
          <p><strong>Email :</strong> {etudiant.email}</p>
          <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
        </>
      )}

      <p><strong>Filière :</strong> {etudiant.filiere}</p>
      <p><strong>Année :</strong> {etudiant.anneeEtude}</p>
      <p><strong>Groupe :</strong> {etudiant.groupe}</p>
      <p><strong>Ville :</strong> {ville}</p>

      <div className="card-buttons">
        <button className="btn" onClick={basculerCoordonnees}>
          {coordonneesVisibles ? "Masquer les coordonnées" : "Afficher les coordonnées"}
        </button>
        <button
          className="btn"
          onClick={() => (window.location.href = `mailto:${etudiant.email}`)}
        >
          Contacter
        </button>
        <button className="btn" onClick={() => onModifier(etudiant.id)}>
          Modifier
        </button>
        <button className="btn btn-danger" onClick={() => onSupprimer(etudiant.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;