const Card = ({id,name,price,addItemToCart})=>{
  return(
    <div style={{width:'250px',height:'200px',backgroundColor:'pink', color:'black',borderRadius:'10px'}}>
      <h4>Product Name:- {name}</h4>
      <p>${price}</p>

      <button onClick={()=>{
        addItemToCart((preve)=>{
          return[...preve,{ id:id,name: name,price: price}]
        })
      }}>Add To Cart</button>
    </div>
  )
}

export default Card