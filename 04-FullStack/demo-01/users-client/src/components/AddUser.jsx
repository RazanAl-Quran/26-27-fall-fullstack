import { useEffect, useState } from 'react';

const AddUser = ({ onAdd }) => {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // if (!name || !age) return;
        // const newUser = { name, age };
        onAdd({ name, age });
        setName("");
        setAge("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} style={{ marginLeft: "10px" }} />
            <button type="submit" style={{ marginLeft: "10px" }}>Add User</button>
        </form>
    );
}

export default AddUser;
