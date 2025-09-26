import axios from 'axios'
const baseUrl = 'http://localhost:3001/persons'

const getAll = () => {
  return axios.get(baseUrl)
}

const getUser = (id) => {
  return axios.get(`${baseUrl}/${id}`)
}

const create = (newPeople) => {
    return axios.post(baseUrl, newPeople)
}

const remove = (id) => {
    return axios.delete(`${baseUrl}/${id}`)
}

const update = (id, updatedPerson) => {
    return axios.put(`${baseUrl}/${id}`, updatedPerson)
}

export default {getAll, getUser, create, remove, update}