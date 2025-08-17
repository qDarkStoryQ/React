import React, {useState, useEffect} from 'react';
import './Main.css';
import Product from '../components/Product';

function Main({addToBasket}) {
    
    const [products, setProducts] = useState([])
    // ..
    const [showAddForm, setShowAddForm] = useState(false);
    const [newProduct, setNewProduct] = useState({
        header: '',
        image: '',
        price: 0,
        _id: Date.now() 
    });


    useEffect(() => {

      const api = 'http://localhost:9001/products'

    fetch(api)
    .then(response => response.json())
    .then ((response) => {
      console.log(response)
      setProducts(response.data)
    })

    }, [])

    const handleInputChange = (e) => {
      const {name, value} = e.target;
      setNewProduct(prev => ({
          ...prev,
          [name]: name === 'price' ? Number(value) : value
      }));
  };

  const handleAddProduct = () => {
    setProducts([...products, newProduct]);
    setNewProduct({
        header: '',
        image: '',
        price: 0,
        _id: Date.now()
    });
    setShowAddForm(false);
};

   
    
    return (
        <div className="Main">
          <button 
                className="add-product-btn"
                onClick={() => setShowAddForm(true)}
            >
                Добавить товар
            </button>

            {showAddForm && (
                <div className="add-product-form">
                    <input
                        type="text"
                        name="header"
                        placeholder="Название товара"
                        value={newProduct.header}
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="image"
                        placeholder="URL изображения"
                        value={newProduct.image}
                        onChange={handleInputChange}
                    />
                    <input
                        type="number"
                        name="price"
                        placeholder="Цена"
                        value={newProduct.price}
                        onChange={handleInputChange}
                    />
                    <button onClick={handleAddProduct}>Добавить</button>
                    <button onClick={() => setShowAddForm(false)}>Отмена</button> </div> )}
        {products.map((item) => (
          <Product 
            key={item._id}
            header={item.header} 
            image={item.image} 
            price={item.price} 
            addToBasket = {() => addToBasket(item)}
          />
        ))}
    </div>
    )
}

export default Main