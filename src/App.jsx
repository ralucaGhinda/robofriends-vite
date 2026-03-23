import React from "react";
import CardList from "./CardList";
//import { robots } from "./robots";
import SearchBox from './SearchBox';
import Scroll from './Scroll';


class App extends React.Component {
    constructor() {
        super()
        this.state = {
            robots: [],
            searchfield: ''
        }
    }

    //we use here = (event) => because, if not, we cannot use 'this' bc. the event takes place in the searchbox onChange} 
        //and thats why it would give me an error because then 'this' would refer to the searchBox on change and not the this.state,
        //how i would actually want it. Rule of Thumb: just use this syntax when you create a method inside on an official
        // react component 
    componentDidMount() {
        fetch('https://jsonplaceholder.typicode.com/users').then(response => response.json())
        .then(people => this.setState({ robots: people }))
    }
    

    onSearchChange = (event) => {
        this.setState({ searchfield: event.target.value })
    }

    render() {
        const filteredRobots = this.state.robots.filter( robot => {
            return robot.name?.toLowerCase().includes(this.state.searchfield.toLowerCase())
        }
    );

    if(this.state.robots.length === 0) {
        <h1>Loading page. Please wait!</h1>
    } else {
        return (
        <div className="tc">
            <h1>RoboFriends</h1>
            <SearchBox searchChange = {this.onSearchChange}/>
            <Scroll>
                 <CardList robots= { filteredRobots }/>
            </Scroll> 
        </div>
    )
    } 
    }

}

export default App;