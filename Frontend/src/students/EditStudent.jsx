
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../layout/Navbar";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {

    let navigate = useNavigate();
    const {id} = useParams()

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
            const response = await axios.put(
                `http://localhost:8080/student/${id}`,
                student
            );

            alert("Student Modifier avec succès !");

        } catch (error) {
            console.log(error);
            alert("Erreur lors de l'ajout");
        }
        navigate('/students')
    };
 
    useEffect(() => {
        axios.get(`http://localhost:8080/student/${id}`)
        .then(response => setStudent(response.data))
    }, [])

    return (
        <>
            <div className="container mt-5">
                <div className="card shadow p-4">
                    <h3 className="mb-3">Modifier Student</h3>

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
                            Modifier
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

export default EditStudent;
