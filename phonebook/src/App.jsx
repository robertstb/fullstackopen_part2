import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import Persons from './components/Persons'
import PersonForm from './components/PersonForm'
import peopleService from './services/people'
import Notification from './components/Notification'

function App() {
  const [persons, setPersons] = useState([]) 
  const [allPeople, setAllPeople] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newSearch, setNewSearch] = useState('')
  const [notification, setNotification] = useState(null)
  const [notificationStyle, setNotificationStyle] = useState('')

  useEffect(() => {
    peopleService
    .getAll()
    .then(response => {
        setPersons(response.data)
        setAllPeople(response.data)
      })
  }, [])
  
  const handleOnSubmit = (event) => {
    event.preventDefault()
    if(persons.some(person => person.name === newName)){

      if (confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
      const foundPerson = persons.find(person => person.name === newName)
      const updatedPerson = {
        ...foundPerson,
        number: newNumber
      }
      peopleService
        .update(foundPerson.id, updatedPerson)
        .then(response => {
          setPersons(persons.map(person => person.id !== foundPerson.id ? person : response.data))
          setNewName('');
          setNewNumber('');
          setNotificationStyle('notification');
          setNotification(`${newName} has been updated`)
          setTimeout(() => {
          setNotification(null)
        }, 5000)
        })
        .catch(error => {
          setNotificationStyle('notification-error')
          setNotification(`Information of ${newName} has already been removed from server`)
          setTimeout(() => {
          setNotification(null)
        }, 5000)

          })
  
      } else {
        setNewName('');
        setNewNumber('');
      }


    } else {
    const newPersonObject = {
    name: newName,
    number: newNumber
    }
    peopleService
      .create(newPersonObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNotificationStyle('notification')
        setNotification(`${newName} has been added.`)
          setTimeout(() => {
          setNotification(null)
        }, 3000)
      })
    setNewName('');
    setNewNumber('');
    }
  }
  
  const handleOnName = (event) => {
    setNewName(event.target.value)
  }

  const handleOnNumber = (event) => {
    setNewNumber(event.target.value)
  }

  useEffect(() => {
    const filteredPersons = allPeople.filter(person => person.name.toLowerCase().includes((newSearch || '').toLowerCase()));
    setPersons(filteredPersons)
  }, [newSearch, allPeople])

  const handleOnSearch = (event) => {
    setNewSearch(event.target.value)
  }

  const handleOnDelete = (name, id) => {
    if (confirm(`Delete ${name}?`)) {
    peopleService
      .remove(id)
      .then(response => {
        setPersons(persons.filter(person => person.id !== id))
        setNotificationStyle('notification-error')
        setNotification(`${name} has been deleted.`)
          setTimeout(() => {
          setNotification(null)
        }, 3000)
      })
      .catch(error => {
        console.log(error)
      })
    } else {

    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification} messageStyle={notificationStyle}/>
      <Filter value={newSearch} onChange={handleOnSearch}/>
      <h2>add a new</h2>
      <PersonForm handleSubmit={handleOnSubmit} newName={newName} newNumber={newNumber} handleNameChange={handleOnName} handleNumberChange={handleOnNumber}/>
      <h2>Numbers</h2>
      <Persons people={persons} newSearch={newSearch} handleDelete={handleOnDelete}/>
    </div>
  )
}

export default App