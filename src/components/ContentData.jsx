import React, {useContext} from 'react'
import { UserContext, ColorContext } from './MyContext';

const ContentData = () => {
    const user = useContext(UserContext)
    const color = useContext(ColorContext)
// On consomme l'info ds l'enfant le plus petit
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
    

export default ContentData
