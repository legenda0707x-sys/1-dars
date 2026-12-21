import React from "react";

const TapModal = ({
  setTap_modal,
  lvl1_price,
  setlvl1_price,
  lvl1_count,
  setlvl1_count,
  setCoinCount,
  CoinCount,
  setCoinCount_add,
  lvl2_price,
  setlvl2_price,
  lvl2_count,
  setlvl2_count,
  lvl3_price,
  setlvl3_price,
  lvl3_count,
  setlvl3_count,
}) => {
  function handleClick_lvl1() {
    console.log("lvl1_price saved to localStorage:", lvl1_price);
    if (CoinCount >= lvl1_price) {
      setCoinCount((e) => e - lvl1_price);
      setlvl1_price(lvl1_price + 50);
      setlvl1_count(lvl1_count + 2);
      setCoinCount_add(lvl1_count);
    localStorage.setItem("lvl1_price", lvl1_price);

    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  function handleClick_lvl2() {
    if (CoinCount >= lvl2_price) {
      setCoinCount((e) => e - lvl2_price);
      setlvl2_price(lvl2_price + 100);
      setlvl2_count(lvl2_count + 3);
      setCoinCount_add(lvl2_count);
      localStorage.setItem("lvl2_price", lvl2_price);
    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  function handleClick_lvl3() {
    if (CoinCount >= lvl3_price) {
      setCoinCount((e) => e - lvl3_price);
      setlvl3_price(lvl3_price + 200);
      setlvl3_count(lvl3_count + 5);
      setCoinCount_add(lvl3_count);
      localStorage.setItem("lvl3_price", lvl3_price);
    }else {
      alert("You don't have enough coins to upgrade.");
    }
  }

  return (
    <div className="  bottom-[542.5px] left-[10px] flex flex-col gap-[15px] border-[1px] border-[#8575756E] w-fit min-w-[240px] max-w-[369px] bg-[#2C2F35] pt-[42px] pl-[22px] pr-[32px] pb-[29px] shadow-[4px_4px_10px_5px_#00000040] rounded-[20px]">
      <div onClick={() => setTap_modal(false)}>
        <img
          className="items-center w-[15px] h-[15px] flex justify-end ml-[203px] mb-[28px]"
          src="/public/close.png"
          alt=""
        />
      </div>
      <div
        className="bg-[#32363C] px-[13px] py-[6px] rounded-[15px] flex justify-start items-center gap-[12px]"
        onClick={handleClick_lvl1}
      >
        <h1 className="font-semibold text-[9px] text-white border-r-[1px] border-r-[#FFFFFF33] pr-[12px]">
          lvl 1
        </h1>
        <h1 className="pr-[45px] flex items-center font-semibold text-[11px] gap-[3px] text-white">
          +{lvl1_count}{" "}
          <img className="w-[15px] h-[15px]" src="/public/coin.png" alt="" />
        </h1>
        <h1 className="flex items-center font-semibold text-[11px] gap-[3px] text-white">
          -{lvl1_price}{" "}
          <img className="w-[15px]" src="/public/coin.png" alt="" />
        </h1>
      </div>
      <div onClick={handleClick_lvl2} className="bg-[#32363C] px-[13px] py-[6px] rounded-[15px] flex justify-start items-center gap-[12px]">
        <h1 className="font-semibold text-[9px] text-white border-r-[1px] border-r-[#FFFFFF33] pr-[12px]">
          lvl 2
        </h1>
        <h1 className="pr-[45px] flex items-center font-semibold text-[11px] gap-[3px] text-white">
          +{lvl2_count} <img className="w-[15px] h-[15px]" src="/public/coin.png" alt="" />
        </h1>
        <h1 className="flex items-center font-semibold text-[11px] gap-[3px] text-white">
          -{lvl2_price} <img className="w-[15px]" src="/public/coin.png" alt="" />
        </h1>
      </div>
      <div onClick={handleClick_lvl3} className="bg-[#32363C] px-[13px] py-[6px] rounded-[15px] flex justify-start items-center gap-[12px]">
        <h1 className="font-semibold text-[9px] text-white border-r-[1px] border-r-[#FFFFFF33] pr-[12px]">
          lvl 3
        </h1>
        <h1 className="pr-[45px] flex items-center font-semibold text-[11px] gap-[3px] text-white">
          +{lvl3_count} <img className="w-[15px] h-[15px]" src="/public/coin.png" alt="" />
        </h1>
        <h1 className="flex items-center font-semibold text-[11px] gap-[3px] text-white">
          -{lvl3_price} <img className="w-[15px]" src="/public/coin.png" alt="" />
        </h1>
      </div>
    </div>
  );
};

export default TapModal;
