import axios from "axios";
import React, { useRef } from 'react';
function Add(){
    const zero = useRef(null);
    const first = useRef(null);
    const second = useRef(null);
    const third = useRef(null);
    const fourth = useRef(null);
    const fifth = useRef(null);
    const sixth = useRef(null);
    const seventh = useRef(null);

    const handleKeyDown = (e, nextRef) => {

    if (e.key === 'Enter') {

        e.preventDefault();

        if (nextRef && nextRef.current) {

            nextRef.current.focus();

        }

    }

};
  const handleSubmit = async (e) => {

    e.preventDefault();

    const studentData = {

        name: zero.current.value,
        age: first.current.value,
        course: second.current.value,
        gender: third.current.value,
        studentClass: fourth.current.value,
        regno: fifth.current.value,
        address: sixth.current.value,
        phone: seventh.current.value

    };

    try {

        const response = await axios.post(
            "http://localhost:5000/addstudent",
            studentData
        );

        alert(response.data.message);

        e.target.reset();

    } catch (error) {

        console.log(error);

    }

};
    return(
        <>
        <section>
        <h1>ADD STUDENT</h1><br/>
        <div className='d1'>
        <form className="f1" onSubmit={handleSubmit}>
            <div>Name:<br/><input type="text" placeholder="Name"  ref={zero} onKeyDown={(e) => handleKeyDown(e, first)}/></div>
            <div>Age:<br/><input type='number'placeholder="Age" ref={first} onKeyDown={(e) => handleKeyDown(e, second)}/></div>
            <div>Course:<br/><input type="text" placeholder="Course"  ref={second} onKeyDown={(e) => handleKeyDown(e, third )}/></div>
            <div>
                Gender:<br/><input type="text" list="gen" placeholder="Choose gender" onClick={(e) => (e.target.value = "")} ref={third} onKeyDown={(e) => handleKeyDown(e, fourth)}/>

                <datalist id="gen">
                    <option value="Female" />
                    <option value="Male" />
                    <option value="Other" />
                </datalist>
            </div>
            <div>Class:<br/><input type="text" placeholder="Class" ref={fourth} onKeyDown={(e) => handleKeyDown(e, fifth)}/></div>
            <div>Register No:<br/><input type="number" placeholder="Regno" ref={fifth} onKeyDown={(e) => handleKeyDown(e, sixth)}/></div>
            <div>Adress:<br/><textarea  placeholder="Adress" className="ad" ref={sixth} onKeyDown={(e) => handleKeyDown(e, seventh)}/></div>
            <div>Phone:<br/><input type="number" placeholder="Phno" ref={seventh}/></div>
            <div className='d2'><button type="submit" className='btn'>ADD</button></div>
        </form>
        </div>
        </section>
        </>
    )
}
export default Add