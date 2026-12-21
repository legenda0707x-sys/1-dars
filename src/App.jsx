import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Boost from "./Components/Boost";
import Footer from "./Components/Footer";
import TapModal from "./Components/TapModal";
import ExchangeModal from "./Components/ExchangeModal";

export default function App() {
  const [CoinCount, setCoinCount] = useState(1000000);
  const [CoinCount_add, setCoinCount_add] = useState(1);

  const [tap_modal, setTap_modal] = useState(localStorage.getItem("Earn_per_tap") === "true" ? true : false);
  const [exchange_modal, setExchange_modal] = useState(localStorage.getItem("Profit_per_hour") === "true" ? true : false);


  const [lvl1_price, setlvl1_price] = useState(localStorage.getItem("lvl1_price") ? parseInt(localStorage.getItem("lvl1_price")) : 50);
  const [lvl1_count, setlvl1_count] = useState(localStorage.getItem("lvl1_count") ? parseInt(localStorage.getItem("lvl1_count")) : 2);

  const [lvl2_price, setlvl2_price] = useState(localStorage.getItem("lvl2_price") ? parseInt(localStorage.getItem("lvl2_price")) : 100);
  const [lvl2_count, setlvl2_count] = useState(localStorage.getItem("lvl2_count") ? parseInt(localStorage.getItem("lvl2_count")) : 3);

  const [lvl3_price, setlvl3_price] = useState(localStorage.getItem("lvl3_price") ? parseInt(localStorage.getItem("lvl3_price")) : 200);
  const [lvl3_count, setlvl3_count] = useState(localStorage.getItem("lvl3_count") ? parseInt(localStorage.getItem("lvl3_count")) : 5);



  const [hour_lvl1_price, sethour_lvl1_price] = useState(localStorage.getItem("hour_lvl1_price") ? parseInt(localStorage.getItem("hour_lvl1_price")) : 500);
  const [hour_lvl1_count, sethour_lvl1_count] = useState(localStorage.getItem("hour_lvl1_count") ? parseInt(localStorage.getItem("hour_lvl1_count")) : 200);

  const [hour_lvl2_price, sethour_lvl2_price] = useState(localStorage.getItem("hour_lvl2_price") ? parseInt(localStorage.getItem("hour_lvl2_price")) : 1500);
  const [hour_lvl2_count, sethour_lvl2_count] = useState(localStorage.getItem("hour_lvl2_count") ? parseInt(localStorage.getItem("hour_lvl2_count")) : 500);

  const [hour_lvl3_price, sethour_lvl3_price] = useState(localStorage.getItem("hour_lvl3_price") ? parseInt(localStorage.getItem("hour_lvl3_price")) : 5000);
  const [hour_lvl3_count, sethour_lvl3_count] = useState(localStorage.getItem("hour_lvl3_count") ? parseInt(localStorage.getItem("hour_lvl3_count")) : 1000);

  const [CoinHour_add, setCoinHour_add] = useState(0)
  return (
    <div className="bg-black w-full h-[150vh]">
      <div className="bg-[#2C2F35] w-[428px] relative rounded-[50px] mx-auto flex flex-col">
        <h1 className="mt-[40px] text-white flex items-center justify-center text-center font-semibold text-[16px]">
          Hamster Kombat
        </h1>
        <Navbar
        CoinCount_add={CoinCount_add}
          setTap_modal={setTap_modal}
          setExchange_modal={setExchange_modal}
          CoinHour_add={CoinHour_add}
        />
        <div className="flex items-center justify-center gap-2 mt-[38px]">
          <img src="/public/coin.png" alt="" />
          <h1 className="text-[#FFFEFD] text-white text-[40px] font-bold">
            {" "}
            {CoinCount}
          </h1>
        </div>
        <div
          className="cursor-pointer mx-auto mt-[145px] w-[322px] h-[322px] rounded-[50%] bg-[linear-gradient(180deg,#35389E_0%,#1C2848_98%)] flex items-center justify-center border-[20px]  border-[#2B2D74] active:scale-[1.01] active:bg-[linear-gradient(180deg,#4044AD_0%,#253355_98%)]"
          onClick={() => setCoinCount(CoinCount + CoinCount_add)}
        >
          <img
            className="cursor-pointer"
            src="/public/humster_button.png"
            alt=""
          />
        </div>
                {tap_modal && (
          <div className="absolute top-[185px] left-[15px]">
            <TapModal
              setCoinCount={setCoinCount}
              CoinCount={CoinCount}
              setCoinCount_add={setCoinCount_add}
              CoinCount_add={CoinCount_add}
              setTap_modal={setTap_modal}
              lvl1_price={lvl1_price}
              setlvl1_price={setlvl1_price}
              lvl1_count={lvl1_count}
              setlvl1_count={setlvl1_count}
              setlvl2_price={setlvl2_price}
              setlvl2_count={setlvl2_count}
              lvl2_count={lvl2_count}
              lvl2_price={lvl2_price}
              setlvl3_price={setlvl3_price}
              setlvl3_count={setlvl3_count}
              lvl3_count={lvl3_count}
              lvl3_price={lvl3_price}
            />
          </div>
        )}
        {exchange_modal && (
          <div className="absolute top-[185px] right-[15px]">
            <ExchangeModal
             setExchange_modal={setExchange_modal}
             hour_lvl1_price={hour_lvl1_price}
             hour_lvl1_count={hour_lvl1_count}
             hour_lvl2_price={hour_lvl2_price}
             hour_lvl2_count={hour_lvl2_count}
             hour_lvl3_price={hour_lvl3_price}
             hour_lvl3_count={hour_lvl3_count}
             sethour_lvl1_price={sethour_lvl1_price}
             sethour_lvl1_count={sethour_lvl1_count}
             sethour_lvl2_price={sethour_lvl2_price}
             sethour_lvl2_count={sethour_lvl2_count}
             sethour_lvl3_price={sethour_lvl3_price}
             sethour_lvl3_count={sethour_lvl3_count}
              setCoinCount={setCoinCount}
              setCoinCount_add={setCoinCount_add}
              CoinCount={CoinCount}
              CoinHour_add={CoinHour_add}
              setCoinHour_add={setCoinHour_add}
            />
          </div>
        )}
        <Boost />
        <Footer />
      </div>
    </div>  
  );
}
