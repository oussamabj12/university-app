import "./StudentCard.css";

function StudentCard(props) {
  const ville = props.ville || "Non renseignée";

  return (
    <div className="card">
      <img src={props.image} alt="Photo de l'étudiant" className="avatar" />
      <h1>Fiche étudiant</h1>
      <p><strong>Nom &amp; Prénom :</strong> {props.prenom} {props.nom}</p>
      <p><strong>Email :</strong> {props.email}</p>
      <p><strong>Téléphone :</strong> {props.telephone}</p>
      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année :</strong> {props.anneeEtude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>
      <p><strong>Ville :</strong> {ville}</p>
      <button
        className="btn"
        onClick={() => (window.location.href = `mailto:${props.email}`)}
      >
        Contacter
      </button>
    </div>
  );
}

export default StudentCard;