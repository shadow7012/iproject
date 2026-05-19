import axios from "axios";
import { useEffect, useState } from "react";

function View() {

    const [students, setStudents] = useState([]);

    const getStudents = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/students"
            );

            setStudents(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteStudent = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5000/deletestudent/${id}`
            );

            getStudents();

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getStudents();

    }, []);

    return (
        <>
            <section className="s4">
            <h1>VIEW STUDENTS</h1>

            <table border="1" cellPadding="10" className="t1">

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Gender</th>
                        <th>Class</th>
                        <th>Register No</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {students.map((student, index) => (

                        <tr key={index}>

                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.course}</td>
                            <td>{student.gender}</td>
                            <td>{student.studentClass}</td>
                            <td>{student.regno}</td>
                            <td>{student.address}</td>
                            <td>{student.phone}</td>

                            <td>
                                <button onClick={() => deleteStudent(student._id)} className="btn">
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>
</section>
        </>
    );

}

export default View;