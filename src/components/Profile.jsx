import React, { Component } from 'react'
import ProfileData from './ProfileData';

class Profile extends Component {
  render() {
    return (
      <div>
        <h1>Return du fichier : Profile</h1>
        <h2>contenu ProfileData</h2>
        <ProfileData />
      </div>
    )
  }
}

export default Profile
