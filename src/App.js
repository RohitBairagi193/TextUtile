import './App.css';
import React from 'react'
import Navbar from './Modules/Navbar';
import Text from './Modules/Text';
function App(){
  return(
    <div>
    <Navbar title='TEXTUtile'/>
  <div className='container my-3'>
  <Text heading="Enter Text in Box"/></div>
    
    </div>
  );
};
 

export default App;