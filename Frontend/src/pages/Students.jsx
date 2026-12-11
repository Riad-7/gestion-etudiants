import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([]);
  const {id} = useParams();

  
  const loadStudent = async () => {
    await axios.get("http://localhost:8080/student").then(response => setStudents(response.data));
  }
  
  useEffect( () => {
    
    loadStudent();
  }, []);

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:8080/student/${id}`);
    loadStudent();
  }


  return (
    <>
      <div className="container mt-5 d-flex flex-wrap justify-content-arround align-items-center flex-grow-1 ">
        {students.map((student) => (
          <div className="card shadow" style={{ width: "20rem" }}>
            <div className="card-header bg-primary text-white">
              Informations étudiant
            </div>

            <div className="card-body">
              <h5 className="card-title">
                {student.nom} {student.prenom}
              </h5>

              <p className="card-text">
                <strong key={student.id}>ID :</strong> {student.id}
              </p>

              <p className="card-text">
                <strong>Âge :</strong> {student.age} ans
              </p>

              <p className="card-text">
                <strong>Filière :</strong> {student.filiere}
              </p>
              <div>
                <Link to={`/student/${student.id}`} className="btn btn-success m-2">Voir détails</Link>
                <Link to={`/student/${student.id}/edit`} className="btn btn-warning m-2">Modifier</Link>
                <button className="btn btn-danger m-2" onClick={() => deleteStudent(student.id)}>Supprimer</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Students;
