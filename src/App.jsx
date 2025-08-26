import Nav from './Nav'
import Banner from './Banner'
import Footer from './Footer'
import Mechanism from './Mechanism'
import { useEffect, useState } from 'react'

function App() {
  const [total, setTotal] = useState(1900);
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);
  const cost = cart.reduce((prev, curr) => prev + curr.price, 0);

  // const [total, setTotal] = useState(cost);
  // const [grandTotal, setGrandTotal] = useState(0);
 
  

  useEffect(() => {
    fetch('data.json')
      .then(res => res.json())
      .then(data => setData(data))
  }, [])
  const handleAdd = item => {
    if(total < item.price){
      alert("You don't have enough money right now..!");
      return;
    }
    if (cart.includes(item)) {
      alert('this cart already have there');
      return;
    }
  // console.log(typeof item.price)
    setTotal(total - item.price);
    const newCart = [...cart, item];
    setCart(newCart);
   

    console.log(item)
  }

  return (
    <div className='max-w-10/12 w-full mx-auto'>
      <Nav></Nav>
      <Banner total={total}></Banner>
      <Mechanism cart={cart}  cost={cost} handleAdd={handleAdd} data={data}></Mechanism>
      <Footer></Footer>
    </div>
  )
}

export default App
