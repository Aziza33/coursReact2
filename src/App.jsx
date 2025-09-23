import React, { Components} from 'react'
import Profile from './components/Profile'

// import ClassState from './components/ClassState';
import './App.css'
// import FunctionState from './components/FunctionState'
// import ToDo from './components/ToDo'
// import ClassCount from './components/ClassCount'
// import FunctionCount from './components/FunctionCount'
// import Profile from './components/Profile'
import {UserContext, ColorContext} from './components/MyContext'


// function App() {
class App extends React.Component {

  // const [count, setCount] = useState(0)
state = {
    user: {
        name: 'Lisa',
        age: 8
    }
}

render() {
return (
    <>
    <div className="Container">
        {/* <h1>useState Hooks</h1> */}
        <h1>UseContext</h1>
            {/* <ClassState /> */}
            <hr />
            {/* <FunctionState /> */}
            <div className="container">
                {/* <ToDo /> */}
                {/* <ClassCount /> */}
                {/* <FunctionCount /> */}
            </div>
            <div>
                <h2>Contenu du Profile</h2>
                <h2>Import du UserContext Provider et du ColorContext Provider</h2>

            <UserContext.Provider value={this.state.user}>
                <ColorContext.Provider value={'red'}>
                    <Profile />
                </ColorContext.Provider>
            </UserContext.Provider>
            </div>
    </div >
      
 
    
    </>
  )
}
  
}

export default App
