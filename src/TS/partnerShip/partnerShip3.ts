import data from "../../DataBase/db.json";
import { partnerShipType } from "../global";


const partnerShip3 = async () => {
  try {
    const partnerShip3Data = data.partnerShip3 as partnerShipType[];
    const PartnerShip3 = partnerShip3Data.map((item: partnerShipType) => {
      return `<div class="w-full lg:w-[48%]">
        <img class="rounded-[20px] m-auto" src="${item.src}" alt="${item.alt}">
      </div>`;
    });
    document.querySelector(".partnerShip3")!.innerHTML = PartnerShip3.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default partnerShip3;
