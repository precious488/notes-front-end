import { useEffect, useState } from 'react'
import Note from './components/Notes'
import axios from 'axios'
import noteService from './services/noteService'
import Notification from './components/Notification'
import Footer from './components/Footer'


function App(props) {

  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('a new note')
  const [showAll, setShowAll] = useState(true)
  const [errorMessage, setErrorMessage] =useState('some error happened')


  useEffect(()=>{
    noteService.getAll().then(initialNotes =>{setNotes(initialNotes)})
    //  const notes = response.data
  }, [])

console.log('render', notes.length, 'notes')

  const notesToShow = showAll ? notes : notes.filter(note => note.important===true)

  const addNote =(event)=>{
    event.preventDefault()
    
   const noteObject ={
      // id:notes.length +1,
      content:newNote,
      date: new Date().toISOString(),
      important: Math.random() <0.5,
    }
    noteService.create(noteObject).then(returnedNote=>{
      setNotes(notes.concat(returnedNote))
      setNewNote('')
    })
    //   axios.post('http://localhost:3000/notes', noteObject).then(response=>{
    // console.log(response)
    // setNotes(notes.concat(response.data))
    // setNewNote('')
    
  // })

  
  }



  const handeleNOteChange =(event)=>{
    console.log(event.target.value)
    setNewNote(event.target.value)
  }

  const toggleImportanceOf =(id)=>{


    // const url = `http://localhost:3000/notes/${id}`

    const note = notes.find(n=> n.id ===id)
    const changedNote = {...note, important:!note.important}

    noteService.update(id, changedNote).then(returnedNote=>{
      setNotes(notes.map(note=> note.id !==id?note:returnedNote))

    })
    .catch(error=>{
      setErrorMessage(`note '${note.content}' was already rmove from the server`)
      setTimeout(()=>{
        setErrorMessage(null)
      }, 5000)
            setNotes(notes.filter(n=>n.id !== id))
    })


  }

  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage}/>
      <div>
        <button onClick={()=> setShowAll(!showAll)}>show  {showAll?'important':'all'}</button>
      </div>
      <ul>
        {notesToShow.map(note=> <Note key={note.id} note={note} toggleImportance={()=>toggleImportanceOf(note.id)}/>)}
      </ul>

      <form onSubmit={addNote}>
        <input type="text" value={newNote} onChange={handeleNOteChange}/>
        <button type='submit'>save</button>
      </form>
      <Footer/>
    </div>
  )
}

export default App
