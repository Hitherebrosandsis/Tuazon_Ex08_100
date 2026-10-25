import { useState } from 'react'

export default function App() {
  const appliances = [
    {id: 1, name: "Vacuum", imgurl: "https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/dynamic-media/vacuums/sticks/285m/primary/Web-285M-PDP-Dynamic-Media-PRIMARY-IMAGE-FLUFFY.png"},
    {id: 2, name: "Vacuum", imgurl: "https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/leap-petite-global/dynamic-media/vacuums/sticks/285m/primary/Web-285M-PDP-Dynamic-Media-PRIMARY-IMAGE-FLUFFY.png"},
  ];

  const groceries = [
    {id: 1, name: "san sebastian", imgurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaRYvsb9Knt2mJKVUW2ZLL2VjokZpm5sAi8_OXgvr0I9DXseqZGjoDNGmI&s=10"},
  ];

  const accessories = [
    {id: 1, name: "necklace", imgurl: "https://ph.pennypairs.com/cdn/shop/files/SpellGoldNecklace.png?v=1762142736"},
  ];
  
  const genre = appliances;
  const [getgenre, setgenre] = useState(genre);

  return (
    <>
      <header>
        <h1 style={{ flex: "7" }}>
          AB
        </h1>

        <button className="choices" onClick={() => {return setgenre((getgenre) => {
          return appliances
        })}}>
          Appliances
        </button>
        <button className="choices" onClick={() => {return setgenre((getgenre) => {
          return groceries
        })}}>
          Groceries
        </button>
        <button className="choices" onClick={() => {return setgenre((getgenre) => {
          return accessories
        })}}>
          Accessories
        </button>
      </header>

      <div className='market'>
        <div className='stall'>
          {
            getgenre.map((product) => {
              return <div className='productcard' name={product.name}>
                <img className='productcardImg' src={product.imgurl}/>
                <button onClick={() => {alert("Added " + product.name + " to the cart!");}}>Add to cart</button>
              </div>
            })
          }
        </div>
        <div className='cart'>

        </div>
      </div>
    </>
  )
}
