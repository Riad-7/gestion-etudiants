package crud.crud.entity;

import jakarta.persistence.*;

@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column
    private String nom;

    @Column 
    private String prenom;

    @Column 
    private Integer age;

    @Column 
    private String filiere;


    public Student() {}

    public Student(Integer id, String nom, String prenom, Integer age, String filiere) {
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.age = age;
        this.filiere = filiere;
    }


    public Integer getId(){
        return id;
    }

    public Integer setId(Integer id) {
        return this.id = id;
    }

    public String getNom(){
        return nom;
    }

    public String setNom(String nom) {
        return this.nom = nom;
    }

    public String getPrenom(){
        return prenom;
    }

    public String setPrenom(String prenom){ 
        return this.prenom = prenom;
    }

    public Integer getAge(){
        return age;
    }

    public Integer setAge(Integer age) {
        return this.age = age;
    }

    public String getFiliere() {
        return filiere;        
    }

    public String setFiliere(String filiere) {
        return this.filiere = filiere;
    }
}
