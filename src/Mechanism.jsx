import React, { useEffect, useState } from 'react'
import Card from './Card'

const Mechanism = ({data, handleAdd, cart, cost}) => {
    const [btn, setBtn] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
   
    useEffect(() => {
        fetch('btn.json')
        .then(res => res.json())
        .then(data => setBtn(data))
    },[]);
    const handleGrandTotal = (category, e) => {
        const name = category.split(' ')[0];
        if(name === "Buss"){
         setGrandTotal(cost + 100);
         
        }else if(name === "Train"){
            setGrandTotal(cost - 200);
        }
        else{
           setGrandTotal(cost + 500);
        }
    }
 
  return (
    <div className='grid grid-cols-12 gap-4'>
        {/* left side div */}
        <div className='col-span-8 grid grid-cols-2 gap-4'>
            {
            data.map(item => <Card  key={item.id} handleAdd={handleAdd} item={item}></Card>)
            }

        </div>
        {/* right side div */}
        <div className='col-span-4 border h-min-[200px]'>
            <h2 className='text-center my-2'>Cart: {cart.length}</h2>
             <hr />
            <div className=''>
            {
                cart.map(data => <div className='flex justify-between' key={data.id}>
                    <p>{data.place}</p>
                    <p>{data.price}</p>
                </div>)
            }
               
            </div>
            <hr />
            <h2 className='text-center'>Total: {cost}</h2>
            <div className='text-center'>
                {
                    btn.map(btn => <button key={btn.id} onClick={() => handleGrandTotal(btn.category)} className='btn'>{btn.category}</button>)
                }
            </div>
            <hr />
            <h2 className='text-center'>Grand Total:{grandTotal}</h2>
           

        </div>
    </div>
  )
}

export default Mechanism