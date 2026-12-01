import "./App.css";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import studentImage from "./assets/student.jpg";
import studentImage2 from "./assets/student2.jpg";
import studentImage3 from "./assets/student3.jpg";
import Header from "./components/Header.jsx";

const etudiants = [
  {
    prenom: "salem",
    nom: "Ben ahmed ",
    email: "salembenahmed@gmail.com",
    telephone: "+216 99 999 999",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: studentImage,
  },
  {
    prenom: "Mariem",
    nom: "Triki",
    email: "Mariem.triki@gmail.com",
    telephone: "+216 22 345 678",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 1",
    ville: "Sousse",
    image: studentImage2,
  },
  {
    prenom: "Maram",
    nom: "Khalfallah",
    email: "Maram.khalfallah@gmail.com",
    telephone: "+216 27 567 890",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    image: studentImage3,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Navbar />
      <main className="students">
        {etudiants.map((etudiant) => (
          <StudentCard
            key={etudiant.email}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default App;