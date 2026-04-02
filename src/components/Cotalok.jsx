import React, { useState } from 'react'
import styles from "../styles/Cotalok.module.css"

const Cotalok = () => {

  const data =[
    {
      img:"https://www.lurch.de/media/b5/4c/70/1693989554/burger-classic-cheese-rezept.jpg?ts=1753774543",
      title:"Cheese Burger",
      karta:"Burger Arena",
      price:"$3.88"
    },
    {
      img:"https://images.immediate.co.uk/production/volatile/sites/30/2020/08/toffee-apple-cake-4635e94.jpg",
      title:"Toffe's Cake",
      karta:"Top Sticks",
      price:"$4.00"
    },
    {
      img:"https://art-lunch.ru/wp-content/uploads/2018/02/Pancakes_01.jpg",
      title:"Dancake",
      karta:"Cake Wordl",
      price:"$1.99"
    },
    {
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN2_SBRaIjMfXcrPMmoPyB2rbkRtH8MABUGQ&s",
      title:"Crispy Sabdwitch",
      karta:"Fastfoot Dine",
      price:"$3.00"
    },
    {
      img:"https://www.allrecipes.com/thmb/kPvSC54TM7mio78ADIO3TBncrR4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/RM-146035-the-best-thai-coconut-soup-ddmfs-3x4-1741-96cd61c69f0b442392f629a0c65809b7.jpg",
      title:"Thai Soup",
      karta:"Foody man",
      price:"$2.79"
    },
    
    
  ]

  const data1 = [
     {
      img:"https://img.iamcook.ru/2024/upl/recipes/cat/u-bc5209d1850158499881039cf50bc1c3.jpg",
      title:"Foodworid",
      price:"⭐46"
    },
     {
      img:"https://e.lidopiegade.lv/pcrm-images/edieni/deserts-dubaijas-sokolade-2118_opened.jpg",
      title:"Pizzahub",
      price:"⭐40"
    },
     {
      img:"https://img.iamcook.ru/2022/upl/recipes/zen/u-9006fa19d5ee6fd1100570e52dc85a9e.jpg",
      title:"Donuts hut",
      price:"⭐30"
    },
    {
      img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShWVpnM8LtHm6AHFezl9q9b3UCRcl5T1ih_w&s",
      title:"Donuts hut",
      price:"⭐50"
    },
    {
      img:"https://img.freepik.com/premium-photo/healthy-lean-grilled-medium-rare-steak-vegetables-with-whiskey-glass-spice-rustic-pub-tavern-food-styling_157927-3649.jpg",
      title:"Rugy Tuesday",
      price:"⭐26"
    },
    {
      img:"https://eda.rambler.ru/images/RecipePhoto/390x390/zapechennaya-kartoshka-s-kuricey-i-chesnokom-po-derevenski_189162_photo_197185.jpg",
      title:"Kuakata Fried Chicken",
      price:"⭐53"
    },
    {
      img:"https://images.gastronom.ru/pf1E73kh2CtaWAqaxX_GgaZBrrjs1Eo8Kx_GNzVuLic/pr:recipe-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzLzYyMWUxZjgxLWMyOTUtNDkxZi1iOGNhLWM0YTQ1ZTZkY2JlNS5qcGc.webp",
      title:"Red Square",
      price:"⭐32"
    },
    {
    img:"https://static.1000.menu/img/content/31100/amerikanskaya-yaichnica-s-bekonom_1546629198_1_max.jpg",
      title:"Red Square",
      price:"⭐48"
    },
    
  ]

  return (
    <div className={styles.div}>
    <p className={styles.text}>Popular items</p>
      <ul className={styles.ul}>
      {data.map((el, index) => (
        <li className={styles.li} key={index}>
          <img className={styles.img} src={el.img} alt={el.title} width="100" />
          <h3>{el.title}</h3>
          <p className={styles.orgtext}>{el.karta}</p>
          <span>{el.price}</span>
          <button className={styles.button}>Order Nom</button>
        </li>
      ))}
    </ul >
          <p className={styles.text1}>Popular items</p>
          <ul className={styles.ul1}>
            {data1.map((el,index) =>(
              <li className={styles.li1} key={index}>
                <img className={styles.img1} src={el.img} alt={el.title} width="100"/>
                <h3>{el.title}</h3>
                <span className={styles.orgtext1}>{el.price}</span>
                <button className={styles.button1}>Open Now</button>
              </li>
            ))}
          </ul>

    </div>
  )
}

export default Cotalok