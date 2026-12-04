function Student({ name = 'Student', age = 'Not provided', gender = 'Not provided' }) {
  return (
    <div>
      <h1>Welcome to the Student Page</h1>
      <p>Student Information</p>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Gender: {gender}</p>
    </div>
  )
}

export default Student
