import React from 'react'

function Webclass(props) {
  return (
    <div>
      <h1>
        {props.member} a web class student has a {props.color} colored bag.
      </h1>
    </div>
  )
}

export default Webclass
