import { useState } from "react";
import Header from "./Header";
import Student from "./Student";
import Footer from "./Footer";
import Button from "./Button";
import "./App.css";

type StudentType = {
  name: string;
  course: string;
};

function App() {
  const [students] = useState<StudentType[]>([
    { name: "Le Ann A. Lazaro", course: "ACT-MM-2A" },
    { name: "Maria Santos", course: "BSCS-2B" },
      { name: "Homer Ballesteros", course: "BSIT-3A" },
         { name: "Asher Basilio", course: "BSIT-2A" },
            { name: "Jake Calder", course: "ACT-MM-1A" },
             { name: "Janine Neives", course: "ACT-MM-2A" },
              { name: "Rafaela Mendoza", course: "BSCS-3B" },


  ]);



  return (
    <>
      <Header studentCount={students.length} />

      {students.map((student, index) => (
        <Student
          key={index}
          name={student.name}
          course={student.course}

        />
      ))}

      
      <Button label="Save" onClick={() => alert("Saved!")} />
      <Button label="Cancel" onClick={() => alert("Cancelled!")} />

      <Footer />
    </>
  );
}

export default App;

