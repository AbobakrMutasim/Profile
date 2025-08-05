import React from 'react'

function Link({name, url}) {
  return( 
    <li className="list-item">
      <a href={url}>{name}</a>
    </li>
      


  );
}
export default Link;
