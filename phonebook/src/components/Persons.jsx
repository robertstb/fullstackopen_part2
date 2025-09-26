import Person from './Person'

const Persons = ({people, handleDelete}) => {

  if (people.length === 0) return <p>No numbers available.</p>

  return (
    <>
    {people.map(person => <Person key={person.id} person={person} onDelete={() => handleDelete(person.name, person.id)}/>)}
    </>
  )
}

export default Persons