
import { useState } from "react";
import axios from "axios";
import Navbar from "../layout/Navbar";
import { useNavigate } from "react-router-dom";

function AddStudent() {

    let navigate = useNavigate();

    const [student, setStudent] = useState({
        nom: "",
        prenom: "",
        age: "",
        filiere: ""
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:8080/student",
                student
            );

            alert("Student ajouté avec succès !");

        } catch (error) {
            console.log(error);
            alert("Erreur lors de l'ajout");
        }
        navigate('/students')
    };

    return (
        <>
            <div className="container mt-5">
                <div className="card shadow p-4">
                    <h3 className="mb-3">Ajouter Student</h3>

                    <form onSubmit={handleSubmit}>

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="nom"
                            placeholder="Nom"
                            value={student.nom}
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="prenom"
                            placeholder="Prénom"
                            value={student.prenom}
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={student.age}
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="filiere"
                            placeholder="Filière"
                            value={student.filiere}
                            onChange={handleChange}
                            required
                        />

                        <button className="btn btn-success w-100 mb-3" type="submit">
                            Ajouter
                        </button>
                        

                    </form>
                    <button className="btn btn-primary w-100" onClick={() => {navigate("/students")}} >
                            Retour
                        </button>
                </div>
            </div>
        </>
        
    );
}

export default AddStudent;
