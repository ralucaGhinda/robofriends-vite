import React from "react";

const Card = (props) => {

    const {nameToGive, emailToGive, idToGive} = props;
    return(
        <div className='tc black bg-light-green dib br3 pa3 ma2 grow bw2 shadow-5'>
            <img alt='photo of robot' src={`https://robohash.org/${idToGive}?size=200x200`} />
            <h2>{nameToGive}</h2>
            <p>{emailToGive}</p>
        </div>
    )
}

export default Card;