import React from 'react';
import './ProductInBasket.css'

function ProductInBasket({header, image, price, productId, deleteFromBasket}) {
    return(
        <div className='ProductInBasket'>
            <img src={image} alt={header}></img>
            <h1>{header}</h1>
            <p>{`${price} руб`}</p>  
            <button onClick={() => deleteFromBasket(productId)}> 
                Удалить
            </button>
        </div>
    )
}

export default ProductInBasket