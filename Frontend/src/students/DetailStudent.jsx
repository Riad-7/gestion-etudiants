import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function DetailStudent() {
  const [student, setStudent] = useState(
    {
        nom: "",
        prenom: "",
        age: 0,
        filiere: ""
    }
  );
  const { id } = useParams();
  const navigate = useNavigate()
  useEffect(() => {
    axios
      .get(`http://localhost:8080/student/${id}`)
      .then((response) => setStudent(response.data));
  }, []);
  return (
    <>
      <div className="container mt-5">
        <div
          className="card shadow border-0 mx-auto"
          style={{ maxWidth: "600px" }}
        >
          <div className="card-header bg-primary text-white p-4">
            <h3 className="mb-0">Student Details</h3>
            <small>Informations de l'étudiant</small>
          </div>

          <div className="card-body p-4">
            <div className="text-center mb-4">
              <div
                className="rounded-circle bg-primary text-white
                 d-inline-flex justify-content-center
                 align-items-center"
                style={{ width: "90px", height: "90px", fontSize: "30px" }}
              >
                {student.prenom.charAt(0)}
              </div>

              <h4 className="mt-3">
                {student.prenom} {student.nom}
              </h4>
              <span className="badge bg-success">Étudiant</span>
            </div>

            <hr />

            <div className="row mb-3">
              <div className="col-6 text-muted">Nom complet</div>
              <div className="col-6 fw-bold">
                {student.nom} {student.prenom}
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-6 text-muted">Âge</div>
              <div className="col-6 fw-bold">{student.age} ans</div>
            </div>

            <div className="row mb-3">
              <div className="col-6 text-muted">Filière</div>
              <div className="col-6 fw-bold">{student.filiere}</div>
            </div>

            <hr />

            <button
              className="btn btn-outline-primary w-100"
              onClick={() => navigate("/students")}
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default DetailStudent;
