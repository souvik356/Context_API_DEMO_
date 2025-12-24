const CardItem = ({id,name,price,cartItems,removeItemFromCart})=>{
  console.log('cartItems',cartItems)
  console.log('id',id)
  const handleDelete = (id)=>{
    const data = cartItems.filter((data) => id !== data.id)
    console.log('data',data)
    removeItemFromCart(data)
  }
  return(
    <div style={{width:'250px',height:'200px',backgroundColor:'pink', color:'black',borderRadius:'10px'}}>
      <h4>Product Name:- {name}</h4>
      <p>${price}</p>

      <button onClick={()=>handleDelete(id)}>Remove from Cart</button>
    </div>
  )
}

export default CardItem