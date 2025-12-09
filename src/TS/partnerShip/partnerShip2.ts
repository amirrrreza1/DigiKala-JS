import data from "../../DataBase/db.json";
import { partnerShipType } from "../global";


const partnerShip2 = async () => {
  try {
    const partnerShip2Data = data.partnerShip2 as partnerShipType[];
        const PartnerShip2 = partnerShip2Data.map((item: partnerShipType) => {
          return `<div class="w-full lg:w-[48%]">
        <img class="rounded-[20px] m-auto" src="${item.src}" alt="${item.alt}">
      </div>`;
        });
    document.querySelector(".partnerShip2")!.innerHTML = PartnerShip2.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default partnerShip2;
