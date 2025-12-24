import './App.css';
import { useContext, useEffect } from 'react';
import { CounterContext } from './context/counter';
import { CartContext } from './context/CartContext';
import Card from './component/Card';
import CardItem from './component/CardItem';
function App() {
  const counterContext = useContext(CounterContext);
  const cartContext = useContext(CartContext);
  console.log('cartContext', cartContext);

  const item = [
    {
      id: 0,
      name: 'Macbook Pro',
      price: '100000',
    },
    {
      id: 1,
      name: 'Watch Pro',
      price: '5000',
    },
    {
      id: 2,
      name: 'iphone Pro',
      price: '80000',
    },
  ];
  return (
    <>
      {/* <div>
        <h1>Count :- {counterContext.count}</h1>

        <div style={{display:'flex', flexDirection:'column', gap:'20px'}}>
          <button
          disabled={counterContext.count >= 10}
            onClick={() => counterContext.setCount(counterContext.count + 1)}
          >
            Press Me(+)
          </button>
          <button
          disabled={counterContext.count<=0}
            onClick={() => counterContext.setCount(counterContext.count - 1)}
          >
            Press Me(-)
          </button>
        </div>
      </div> */}
      <div
        style={{ display: 'flex', gap: '70px', justifyContent: 'space-around' }}
      >
        <div>
          <h1>Product</h1>
          <div
            style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}
          >
            {item.map((data, index) => {
              return <Card key={index} id={data.id} name={data.name} price={data.price} addItemToCart = {cartContext.setCart} />;
            })}
          </div>
        </div>
        <div
          style={{ width: '10px', height: '90px', backgroundColor: 'white' }}
        ></div>
        <div>
          <h1>Cart Item {cartContext.cart.length}</h1>

          <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
            {
              cartContext.cart.length == 0 ? <p>Empty Cart</p> :cartContext.cart.map((data,index)=>{
                return(
                  <CardItem key={index} id={data.id} name={data.name} price={data.price} cartItems={cartContext.cart} removeItemFromCart={cartContext.setCart} />
                )
              })
            }
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
