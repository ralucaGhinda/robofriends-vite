import React from "react";
import Card from "./Card";

const CardList = ({ robots }) => {
    const cardsArray = robots.map((user, i) => {
        return (
            <Card 
        key={robots[i].id} 
        idToGive={robots[i].id}
        nameToGive= {robots[i].name} 
        emailToGive = {robots[i].email} 
        />
        )
    })
    return (
        <div>
            {cardsArray}
        </div>
    )
}

export default CardList;