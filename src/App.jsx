import React from 'react'
import AddMarks from './AddMarks'
import MarksList from './MarksList'    
import MarksProvider from './MarksContext' 

export default function App() {
  return (
    <MarksProvider>
    <div className='app-container'>
      <h1>Welcome to KL University Marks Portal</h1>
      <AddMarks/>
      <hr />
      <MarksList/>
    </div>
    </MarksProvider>
  );
}
