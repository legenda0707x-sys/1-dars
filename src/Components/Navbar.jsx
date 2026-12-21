import React from "react";
import { NavbarInfo } from "../data";

const Navbar = ({ setTap_modal, setExchange_modal, CoinCount_add, CoinHour_add }) => {
  return (
    <div className="flex gap-4">
      {NavbarInfo.map((item) => (
        <div
          onClick={() => {
            if (item.title === "Earn per tap") {
              setTap_modal((e) => !e);
              localStorage.setItem("Earn_per_tap", item.value);
            } else if (item.title === "Profit per hour") {
              setExchange_modal((e) => !e);
              localStorage.setItem("Profit_per_hour", item.value);
            }
          }}
          key={item.id}
          style={{ backgroundColor: item.colors.background }}
          className="rounded-[10px] px-[30px] py-[9px] w-[115px] mt-[56px] flex flex-col items-center  justify-center ml-[9px]"
        >
          <div
            className="font-medium text-[11px] flex items-center whitespace-nowrap justify-center"
            style={{ color: item.colors.title }}
          >
            {item.title}
          </div>

          <div
            className="mt-[3px] text-center font-semibold text-[10px] flex items-center whitespace-nowrap justify-center"
            style={{ color: item.colors.value }}
          >
            {item.title === "Earn per tap" ? '+' + CoinCount_add : item.title === "Profit per hour" ? '+' + CoinHour_add : item.value}
          </div>
        </div>
      ))}
    </div>
    // <div className='flex  items-center justify-center mt-[20px]'>
    //     {NavbarInfo.map((item) => (
    //         <div key={item.id} className='bg-[#2C2F35] rounded-[10px] p-4 m-2 flex items-center'>
    //             <h3 className='text-[14px] font-semibold' style={{ color: item.colors.title }}>
    //                 {item.title}
    //             </h3>
    //             <p className='text-[20px] font-bold' style={{ color: item.colors.value }}>
    //                 {item.value}
    //             </p>
    //         </div>
    //     ))}
    // </div>
  );
};

export default Navbar;
