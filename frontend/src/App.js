import React, {useState} from 'react';
import './App.css';
import Header from './components/Header';
import Main from './views/Main';
import Footer from './components/Footer';
import Basket from './views/Basket';
import LK from './views/LK';
import ModalBox from './components/ModalBox';
import Login from './components/Login';
import Registration from './components/Registration';





function App() {

  const[page, setPage] = useState('Main')
  const[basketProducts, setBasketProducts] = useState([])

  
  const addToBasket = (product) => {
    setBasketProducts([...basketProducts, product])
  }

  const deleteFromBasket = (productId) => {
    setBasketProducts(basketProducts.filter(item => item._id !== productId));
  };

  const pages = {
    Main: <Main addToBasket={addToBasket} />,
    Basket: <Basket 
              basketProducts={basketProducts} 
              deleteFromBasket={deleteFromBasket}
              setBasketProducts={setBasketProducts}
              />,
    LK: <LK/>
  }

  const[modalBox, setModalBox] = useState('none')

  const modalBoxes = {
    none: null,
    Login:  <ModalBox setModalBox = {setModalBox}>  <Login />   </ModalBox>,
    Registration: <ModalBox setModalBox = {setModalBox}> <Registration /> </ModalBox>
  }

  
  


  return (
    <div className="App">
      <Header setPage = {setPage} setModalBox = {setModalBox}/>
      {pages[page]}
      {modalBoxes[modalBox]}
      <Footer />
    </div>
  );
}

export default App;