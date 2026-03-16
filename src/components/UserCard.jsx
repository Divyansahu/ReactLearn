import React from 'react'
import dev from '../assets/dev.jpg'
import './UserCard.css'

const UserCard = (props) => {
    return(
        <div className='user-container' style={props.style}>
            <p id='user-name'>{props.name}</p>
            <img id='user-image' src={dev} alt="dev" />
            <p id='user-desc'>{props.disc}  {props.name}</p>
        </div>
    )
}

export default UserCard