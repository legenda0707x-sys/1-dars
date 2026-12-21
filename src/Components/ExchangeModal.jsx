import React from "react";

const ExchangeModal = ({
  setExchange_modal,
  setCoinCount,
  CoinCount,
  setCoinCount_add,
  hour_lvl1_price,
  hour_lvl1_count,
  hour_lvl2_price,
  hour_lvl2_count,
  hour_lvl3_price,
  hour_lvl3_count,
  sethour_lvl1_price,
  sethour_lvl1_count,
  sethour_lvl2_price,
  sethour_lvl2_count,
  sethour_lvl3_price,
  sethour_lvl3_count,
  CoinHour_add,
  setCoinHour_add,
}) => {

function handleHourClick_lvl1() {
    if (CoinCount >= hour_lvl1_price) {
      setCoinCount((e) => e - hour_lvl1_price);
      sethour_lvl1_price(hour_lvl1_price * 2);
      sethour_lvl1_count(hour_lvl1_count + 100);
      setCoinHour_add(hour_lvl1_count);
      setInterval(() => {
        setCoinCount((e) => e + hour_lvl1_count);
      }, 3600000);
      localStorage.setItem("hour_lvl1_price", hour_lvl1_price);
    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  function handleHourClick_lvl2() {
    if (CoinCount >= hour_lvl2_price) {
      setCoinCount((e) => e - hour_lvl2_price);
      sethour_lvl2_price(hour_lvl2_price * 2);
      sethour_lvl2_count(hour_lvl2_count + 100);
      setCoinHour_add(hour_lvl2_count);
      setInterval(() => {
        setCoinCount((e) => e + hour_lvl2_count);
      }, 3600000);
      localStorage.setItem("hour_lvl2_price", hour_lvl2_price);
    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  function handleHourClick_lvl3() {
    if (CoinCount >= hour_lvl3_price) {
      setCoinCount((e) => e - hour_lvl3_price);
      sethour_lvl3_price(hour_lvl3_price * 2);
      sethour_lvl3_count(hour_lvl3_count + 100);
      setCoinHour_add(hour_lvl3_count);
      setInterval(() => {
        setCoinCount((e) => e + hour_lvl3_count);
      }, 3600000);
      localStorage.setItem("hour_lvl3_price", hour_lvl3_price);
    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  return (
    <div className=" bottom-[542.5px] left-[10px] flex flex-col border-[1px] border-[#8575756E] w-[352px] h-[471px] bg-[#2C2F35] pt-[35px] px-[28px] pb-[64px] shadow-[4px_4px_10px_5px_#00000040] rounded-[20px]">
      <div
        className="flex items-end justify-end"
        onClick={() => setExchange_modal(false)}
      >
        <img
          className="w-[19px] h-[19px] self-end mb-[35px]"
          src="/close.png"
          alt=""
        />
      </div>
      <div onClick={handleHourClick_lvl1} className="bg-[#32363C] rounded-[15px] overflow-hidden mb-[12px]">
        <div className="h-[64px] flex items-center px-[12px] gap-[15px]">
          <img
            className="w-[56.72711944580078px] h-[32.979705810546875px] object-contain"
            src="/public/Exclude.png"
            alt=""
          />
          <div className="flex flex-col gap-[5px]">
            <h1 className="font-normal text-[9px] text-white">
              Top 10 cmc pairs
            </h1>
            <p className="text-[7px] font-medium text-[#A5A5A5]">
              Profit per hour
            </p>
            <div className="flex items-center gap-[3px]">
              <img className="w-[12px] h-[12px]" src="/coin.png" alt="" />
              <span className="font-semibold text-[8.2px] text-white">{hour_lvl1_count}</span>
            </div>
          </div>
        </div>
        <div className="h-[37px] border-t border-[#FFFFFF0D] flex items-center px-[30px] gap-[12px]">
          <span className="text-[9px] font-semibold text-white border-r border-[#FFFFFF33] pr-[12px]">
            lvl 1
          </span>
          <div className="flex items-center gap-[4px]">
            <img className="w-[15px] h-[15px]" src="/coin.png" alt="" />
            <span className="text-[11px] text-white font-semibold">{hour_lvl1_price}</span>
          </div>
        </div>
      </div>
      <div onClick={handleHourClick_lvl2} className="bg-[#32363C] rounded-[15px] overflow-hidden mb-[12px]">
        <div className="h-[64px] flex items-center px-[12px] gap-[15px]">
          <img
            className="w-[48px] h-[48px] object-contain"
            src="/public/image 5.png"
            alt=""
          />
          <div className="flex flex-col gap-[5px]">
            <h1 className="font-normal text-[9px] text-white">Meme coins</h1>
            <p className="text-[7px] font-medium text-[#A5A5A5]">
              Profit per hour
            </p>
            <div className="flex items-center gap-[3px]">
              <img className="w-[12px] h-[12px]" src="/coin.png" alt="" />
              <span className="font-semibold text-[8.2px] text-white">{hour_lvl2_count}</span>
            </div>
          </div>
        </div>
        <div className="h-[37px] border-t border-[#FFFFFF0D] flex items-center px-[30px] gap-[12px]">
          <span className="text-[9px] font-semibold text-white border-r border-[#FFFFFF33] pr-[12px]">
            lvl 1
          </span>
          <div className="flex items-center gap-[4px]">
            <img className="w-[15px] h-[15px]" src="/coin.png" alt="" />
            <span className="text-[11px] text-white font-semibold">{hour_lvl2_price}</span>
          </div>
        </div>
      </div>
      <div onClick={handleHourClick_lvl3} className="bg-[#32363C] rounded-[15px] overflow-hidden">
        <div className="h-[64px] flex items-center px-[12px] gap-[15px]">
          <img
            className="w-[32px] h-[20px] object-contain"
            src="/public/x10.png"
            alt=""
          />

          <div className="flex flex-col gap-[5px]">
            <h1 className="font-normal text-[9px] text-white">
              Margin trading x10
            </h1>
            <p className="text-[7px] font-medium text-[#A5A5A5]">
              Profit per hour
            </p>
            <div className="flex items-center gap-[3px]">
              <img className="w-[12px] h-[12px]" src="/coin.png" alt="" />
              <span className="font-semibold text-[8.2px] text-white">{hour_lvl3_count}</span>
            </div>
          </div>
        </div>

        <div className="h-[37px] border-t border-[#FFFFFF0D] flex items-center px-[30px] gap-[12px]">
          <span className="text-[9px] text-white border-r border-[#FFFFFF33] pr-[12px]">
            lvl 1
          </span>
          <div className="flex items-center gap-[4px]">
            <img className="w-[15px] h-[15px]" src="/coin.png" alt="" />
            <span className="text-[11px] text-white font-semibold">{hour_lvl3_price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangeModal;
