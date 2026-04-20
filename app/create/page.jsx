"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

const Create = () => {
    let [name, setName] = useState("")
    let [price, setPrice] = useState("")
    let [description, setDescription] = useState("")
    let router = useRouter()
    function handleSubmit(e) {
        e.preventDefault();
        fetch('/api/students', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, price, description })
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            router.push('/');
        });
    }
    return (
        <div>
            <h1>Create Student</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <button type="submit">Create</button>
            </form>
        </div>
     )
}

export default Create