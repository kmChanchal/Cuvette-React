import React from 'react';
import Header from './Header';
import Footer from './Footer'; 
import CartItem from './CartItem'; 


function App() {
    return (
        <>
        <Header />
            <div>
                <h1>Welcome to My React App</h1>
            </div>
            <Footer />
            <CartItem title={"Product 1"} desc={"This is product 1 description" }/>
            <CartItem title={"Product 2"} desc={"This is product 2 description"} />
            <CartItem title={"Product 3"} desc={"This is product 3 description" }/> 
            </>
    );
}
export default App;