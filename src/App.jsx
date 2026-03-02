import "./App.css";
import Nav from "./Compnenst/Nav/Nav";
import Header from "./Compnenst/Header/Header";
import Hero from "./Compnenst/hero/hero";
import Section from "./Compnenst/Section/Section";
import Continer from "./Compnenst/Continer/Continer";
import Footer from "./Compnenst/Footer/Footer";
import { useState } from "react";
import Popup from "./Compnenst/Popup/Popup";
import PopupSignUp from "./Compnenst/PopupSignUp/PopupSignUp";

function App() {
  const cards = [
    {
      img: "./Card1.png",
      h5: "Alec Whitten • 1 Jan 2023",
      h3: "Bill Walsh leadership lessons",
      imgicon: "./Icon-this.png",
      p: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
    },
    {
      img: "./Card2.png",
      h5: "Demi WIlkinson • 1 Jan 2023",
      h3: "PM mental models",
      imgicon: "./Icon-this.png",
      p: "Mental models are simple expressions of complex processes or relationships.",
    },
    {
      img: "./Card3.png",
      h5: "Candice Wu • 1 Jan 2023",
      h3: "What is Wireframing?",
      imgicon: "./Icon-this.png",
      p: "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    },
    {
      img: "./Card4.png",
      h5: "Natali Craig • 1 Jan 2023",
      h3: "How collaboration makes us better designers",
      imgicon: "./Icon-this.png",
      p: "Collaboration can make our teams stronger, and our individual designs better.",
    },
    {
      img: "./Card5.png",
      h5: "Drew Cano • 1 Jan 2023",
      h3: "Our top 10 Javascript frameworks to use",
      imgicon: "./Icon-this.png",
      p: "JavaScript frameworks make development easy with extensive features and functionalities.",
    },
    {
      img: "./Card6.png",
      h5: "Orlando Diggs • 1 Jan 2023",
      h3: "Podcast: Creating a better CX Community",
      imgicon: "./Icon-this.png",
      p: "Starting a community doesn’t need to be complicated, but how do you get started?",
    },
  ];

  const [showpop, setshowpop] = useState(false);
  const [showSingUp, setSingUp] = useState(false);
  return (
    <>
      <Header>
        <Nav onOpenPopup={() => setshowpop(true)} />
        <Hero></Hero>
      </Header>

      <Section>
        <h1>All Blog Posts</h1>
        <Continer>
          {cards.map((card, index) => (
            <div className="cardSection" key={index}>
              <div className="img">
                <img src={card.img} alt="this is img" />
              </div>
              <div className="text">
                <h5>{card.h5}</h5>
                <div className="imgAndText">
                  <h3>{card.h3}</h3>
                  <img src={card.imgicon} alt="" />
                </div>

                <p>{card.p}</p>
              </div>
            </div>
          ))}
        </Continer>
      </Section>
      {/* تابع العرض ازا true */}
      {showpop && (
        // ازا صح نفذ هي الواجهة
        <Popup
          // هون زر الاغلاق
          // ازا ضغطنا يغير الحالة للبوب
          onClose={() => setshowpop(false)}
          // show pop sing up
          onOpenSingUp={() => setSingUp(true)}
        />
      )}

      {showSingUp && (
        <PopupSignUp
          onClose={() => setSingUp(false)}
          onOpenPopup={() => {
            // سكّر PopupSignUp
            setSingUp(false);
            // افتح Popup Sign In
            setshowpop(true);
          }}
        />
      )}

      <Footer></Footer>
    </>
  );
}

export default App;
