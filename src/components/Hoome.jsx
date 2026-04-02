import style from "../styles/Hoome.module.css";
import { IoLocationSharp } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { BiSolidBadgeDollar } from "react-icons/bi";
import { GiDonut } from "react-icons/gi";

const Hoome = () => {
  const Data = [
    {
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      discout: "15% off",
      title: "Vegetable Salad With Chicken",
      days: "6 Days Remaining",
    },
    {
      img: "https://www.wikihow.com/images_en/thumb/d/d3/Make-Old-Style-Macaroni-and-Cheese-Step-8-Version-3.jpg/v4-1200px-Make-Old-Style-Macaroni-and-Cheese-Step-8-Version-3.jpg",
      discout: "10% off",
      title: "Cheese Macaroni",
      days: "5 Days Remaining",
    },
    {
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      discout: "25% off",
      title: "Vegetable Salad",
      days: "7 Days Remaining",
    },
    {
      img: "https://jonikitchen.ru/wp-content/uploads/2020/04/%D0%A2%D1%8B%D0%BA%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B8%CC%86-%D0%BA%D1%80%D0%B5%D0%BC-%D1%81%D1%83%D0%BF.jpg",
      discout: "20% off",
      title: "Pumpkin Soup",
      days: "8 Days Remaining",
    },
  ];

  return (
    <>
      <header className={style.header}>
        <div className={style.logo}>🍔 foodWagon</div>

        <div className={style.box3}>
          Deliver to: 🚩
          <span>Current Location Mohammadpur Bus Stand, Dhaka</span>
        </div>

        <div className={style.box2}>
          <input type="text" placeholder="🔍 Search Food" />
          <button className={style.login}>👤 Login</button>
        </div>
      </header>

      <section className={style.within}>
        <div className={style.left}>
          <h1>Are you starving?</h1>
          <p>Within a few clicks, find meals that are accessible near you</p>

          <div className={style.find}>
            <input type="text" placeholder="Enter Your Address" />
            <button>🔍Find Food</button>
          </div>
        </div>

        <div className={style.image}>
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947"
            alt="food"
          />
        </div>
      </section>

      <section className={style.cards}>
        {Data.map((card, index) => (
          <div className={style.card} key={index}>
            <img src={card.img} />
            <div className={style.greys}>{card.discout}</div>
            <h3>{card.title}</h3>
            <p>{card.days}</p>
          </div>
        ))}
      </section>

      <section className={style.how}>
        <h2>How does it work</h2>

        <div className={style.steps}>
          <div className={style.step}>
            <div className={style.icon}>
              <IoLocationSharp />
            </div>
            <h4>Select location</h4>
            <span>Choose the location where your food will be delivered</span>
          </div>

          <div className={style.step}>
            <div className={style.icon}>
              <FaBell />
            </div>
            <h4>Choose order</h4>
            <span>Check over hundreds of menus</span>
          </div>

          <div className={style.step}>
            <div className={style.icon}>
              <BiSolidBadgeDollar />
            </div>
            <h4>Pay advanced</h4>
            <span>Quick and simple payment</span>
          </div>

          <div className={style.step}>
            <div className={style.icon}>
              <GiDonut />
            </div>
            <h4>Enjoy meals</h4>
            <span>Food is delivered to your home</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hoome;
