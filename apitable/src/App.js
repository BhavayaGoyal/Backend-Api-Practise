import {useState, useEffect} from 'react';

function App(){
    const [user, setuser] = useState([])
    const [loading, setLoading] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        _id: "",
        name:"",
        class:"",
        rollNo:"",
        fatherName:"",
        phone:""
    })
    const [editId, setEditId]= useState(null);

    useEffect(()=>{
        setLoading(true)
        fetch("http://localhost:5000/getStudent")
        .then(res => res.json())
        .then(json => setuser(json))
        .finally(()=>{
            setLoading(false)
        })
    },[])

    const fetchData = () => {
        setLoading(true);
        fetch("http://localhost:5000/getStudent")
        .then(res => res.json())
        .then(json => setuser(json))
        .finally(()=> setLoading(false))
    }

    useEffect(()=>{
        fetchData();
    },[])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if(editId){
                const res = await fetch(`http://localhost:5000/updateStudent?Name=${encodeURIComponent(formData.name)}`,{
                    method:"PUT",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify(formData)
                });
                const updatedItem = await res.json();

                setuser(user.map(item =>
                    item._id === editId ? updatedItem:item
                ));
                fetchData();
                setEditId(null);
            } else {
                const res = await fetch("http://localhost:5000/insertStudent", {
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body: JSON.stringify(formData)
                });

                const newItem = await res.json();
                setuser([...user, newItem]);
            }

            setFormData({name:"", class:"", rollNo:"", fatherName:"", phone:""});
            fetchData();
            setShowForm(false);

        } catch (error) {
            console.log(error)
        }
    };

    const handleDelete = async (id) => {
        try {
           await fetch(`http://localhost:5000/removeStudent?Name=${encodeURIComponent(formData.name)}`,{
            method:"DELETE",
           }) 
           setuser(user.filter(item => item._id!==id))

        } catch (error) {
            console.log(error)
        }
    }

    const handleEdit = (item) => {
        setFormData({
            name: item.name,
            class: item.class,
            rollNo: item.rollNo,
            fatherName: item.fatherName,
            phone: item.phone
        });

        setEditId(item._id);
        setShowForm(true)
    }

    return(
        <div className='App'>
            {loading? (
                <div>Loading.... </div>
            ):(
                <>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <h1> Student List</h1>
                    <button onClick={()=> setShowForm(!showForm)}>
                        {showForm ? "CLOSE FORM" : "ADD STUDENT"}
                    </button>
                  </div>

                  {showForm && (
                    <div style={{margin:"15px 0", padding:"10px", border:"1px solid grau"}}>
                        <input
                        type="text"
                        name='name'
                        placeholder='Enter student name'
                        value={formData.name}
                        onChange={handleChange}/>

                        <input
                        type='text'
                        name='class'
                        placeholder='Enter class'
                        value={formData.class}
                        onChange={handleChange}/>

                        <input 
                        type='text'
                        name='rollNo'
                        placeholder='Enter Roll No.'
                        value={formData.rollNo}
                        onChange={handleChange}/>

                        <input 
                        type='text'
                        name='fatherName'
                        placeholder='Enter Father Name'
                        value={formData.fatherName}
                        onChange={handleChange}/>

                        <input
                        type='number'
                        name='phone'
                        placeholder='Enter Phone Number'
                        value={formData.phone}
                        onChange={handleChange}/>

                        <button onClick={handleSubmit}>SUBMIT</button>
                    </div>
                  )}

                  <table border={1}>
                    <thead>
                        <tr>
                          <th>Name</th> 
                          <th>Class</th> 
                          <th>Roll No.</th> 
                          <th>Father Name</th> 
                          <th>Phone Number</th>
                        </tr>
                    </thead>
                    <tbody>
                        {user.map(item => (
                            <tr key={item._id}>
                                <td>{item.name}</td>
                                <td>{item.class}</td>
                                <td>{item.rollNo}</td>
                                <td>{item.fatherName}</td>
                                <td>{item.phone}</td>
                                <td>
                                    <button onClick={()=> handleDelete(item.name)}>DELETE</button>
                                </td>
                                <td>
                                    <button onClick={()=> handleEdit(item)}>UPDATE </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                  </table>
                </>
            )}
        </div>
    )
}

export default App
