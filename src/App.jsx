import React, { useContext } from 'react'
import NoteForm from './components/NoteForm'
import HomePage from './components/HomePage'
import { MyStore } from './Context/Context'
import Nav from './components/Nav'

const App = () => {


  const {  page, setPage  } = useContext(MyStore) 


  return (
   <div>
       <Nav/>
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "form" && <NoteForm setPage={setPage} />}
    </div>
  )


}
export default App