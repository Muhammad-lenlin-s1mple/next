'use client'
import React, { useEffect, useState } from 'react'

const page = () => {
  let  [students, setStudents] = useState([])

useEffect(() => {
  fetch('/api/students').then(res => res.json())
  .then((res) => setStudents(res))
},[])

function handleDelete(id) {
  fetch('/api/students', {
    method: 'DELETE',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ id }),
  });
  alert("Product O'chib ketdi")
}

return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>{student.description}</p>
          <p>Price: ${student.price}</p>
          <button onClick={() => handleDelete(student.id)}>Delete</button>
        </div>
      ))} 
    </div>
  )
}

export default page