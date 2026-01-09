import React, { Component } from 'react';
import Navbar from "./components/navbar.jsx";
import Product from "./components/product.jsx";
import ShoppingCard from './shopping-card.jsx';


class App extends Component {
    state = {
        items: []
    }

    addItem = (amount, name, price) => {
        let currentItmes = this.state.items;

        let exixtingItem = currentItmes.find(item => item.name === name);
        if (exixtingItem) {
            exixtingItem.amount++;
        } else {
        currentItmes.push({ 
            amount, 
            name, 
            price 
        });
        this.setState({items: currentItmes});
        console.log(this.state);
    }
    }

    render() {
        return (<React.Fragment>
            <Navbar />
            <div className="app-container">
            <div className='product-container'>
                <Product onAdd={() => this.addItem(1, 'Tomaten', 2.99)} title="Tomaten" img="/assets/img/tomatoes.jpg" description="Frische Tomaten aus der Region"/>
                <Product onAdd={() => this.addItem(1, 'Gurken', 0.99)} title="Gurken" img="/assets/img/cucumbers.jpg" description="Knackige Gurken aus dem Gewächshaus"/>
                <Product onAdd={() => this.addItem(1, 'Äpfel', 1.99)} title="Äpfel" img="/assets/img/apples.jpg" description="Süße Äpfel vom Obsthof"/>
                <Product onAdd={() => this.addItem(1, 'Birnen', 1.99)} title="Birnen" img="/assets/img/pears.jpg" description="Saftige Birnen aus der Region"/>
            </div>
            <ShoppingCard items={this.state.items} /> 
            </div>
        </React.Fragment>);
    }
}

export default App;