import React, {useState} from 'react';
import './Basket.css'
import ProductInBasket from '../components/ProductInBasket';

function Basket({basketProducts, deleteFromBasket, setBasketProducts}) {

    const[name, setName] = useState('')
    const[phone, setPhone] = useState('')
    const[isCheckOut, setIsCheckOut] = useState(false)
    const[card, setCard] = useState('')

    const Sum = basketProducts.reduce((sum, item) => sum + item.price, 0)
     console.log (Sum)

     const handleOrder = () => {
        if (basketProducts.length === 0) {
            alert ('Корзина пуста')
            return
        }
        else setIsCheckOut(true)
     }

     const submitOrder = (e) => {
        e.preventDefault();
        alert(`Оформлено. ${name}, ваш номер ${phone}, Сумма ${Sum}`)
        setBasketProducts([])
        setIsCheckOut(false)
     }

    return(
        <div className='Basket'>
            <h1>Корзина </h1>
            <div className='BasketProductList'>
                {basketProducts.map((item) => (
                <ProductInBasket 
                key={item._id}
                productId={item._id} 
                header={item.header}
                image={item.image}
                price={item.price}
                deleteFromBasket={deleteFromBasket}
                />
                ))}
            </div>
            <div className='Sum'>
                    <h1>{`Итоговая сумма = ${Sum} руб`}</h1>
            </div>
            {!isCheckOut ? (
                 <button className='Form' onClick={handleOrder}> Оформить заказ</button>
            ) : (
                <form onSubmit={submitOrder} className='submit-form'>
                    <h1>Оформление заказа</h1>
                    <input
                    type='text'
                    placeholder='Ваше имя'
                    value ={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    ></input>
                    <input
                    type='tel'
                    placeholder='Телефон'
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    >
                    </input>
                    <input
                    type='text'
                    placeholder='Номер карты'
                    value={card}
                    onChange={(e) => {setCard(e.target.value)}
                    }
                    required
                    >
                    </input>

                    <button type='submit'>Подтвердить заказ</button>
                    <button type='button' onClick={()=> setIsCheckOut(false)}>Отмена</button>
                </form>
            )}
    
           
        
        </div>
        
    
    )
}

export default Basket