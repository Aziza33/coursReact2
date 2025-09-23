import React, {useContext} from 'react'
import { UserContext, ColorContext } from './MyContext';

const ContentData = () => {
    // const user = useContext(UserContext)
    // const color = useContext(ColorContext)

  return (
    <UserContext.Consumer>
        {
            user => { 
                return (
                    <ColorContext.Consumer>
                        {
                            color => {
                                return (
                                    <div style={{color: color}}>
                                        <h1>Return du fichier : ContentData</h1>
                                        <h2>Contenu ContentData</h2>

                                        <ul>
                                            <li>Nom : {user.name}</li>
                                            <li>Age : {user.age}</li>
                                        </ul>
                                    </div>
                                )
                            } 
                        }              
                    </ColorContext.Consumer>
                )
            }
        }
    
    </UserContext.Consumer>
  )
}

export default ContentData
