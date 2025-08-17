import React from 'react';
import './Product.css'

function Product({header, image, price, addToBasket}) {
    
    
    return(
        <div className='Product'>
            <img src={image} alt={header}></img>
            <h1>{header}</h1>
            <p>{`${price} руб`}</p>
            <button onClick={addToBasket}>Купить</button>  
        </div>
    )
}

export default Product