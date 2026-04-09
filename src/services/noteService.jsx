import axios from "axios";
const baseUrl = 'http://localhost:3000/notes'

const getAll =()=>{
    const request = axios.get(baseUrl)
    const nonExisting ={id:100000, content:'this noe is note save on the server', date:'2019-05-30T17:30.098Z', important:true,}
    return request.then(response=> response.data.concat(nonExisting))
}

const create = newObject =>{
    const request=axios.post(baseUrl, newObject)
    return request.then(response=>response.data)

}

const update =(id, newObject)=>{
    return axios
    .put(`${baseUrl}/${id}`, newObject)
    .then(response=>response.data)
    
}

export default{getAll, create, update}