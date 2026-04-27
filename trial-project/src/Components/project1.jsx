import React, { useState, useEffect } from "react"
 function Project1(props){
    return(
        <div>
           <h2>{props.name}</h2>
           <p>{props.color}</p>
           <h2>{props.text}</h2>
        </div>
    )
 }
 export default Project1;