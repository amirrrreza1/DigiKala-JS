import data from "../../DataBase/db.json";
import { partnerShipType } from "../global";

const partnerShip4 = async () => {
  try {
    const partnerShip4Data = data.partnerShip4 as partnerShipType[];
    const PartnerShip4 = partnerShip4Data.map((item: partnerShipType) => {
      return `<img src="${item.src}" alt="${item.alt}">`;
    });

    document.querySelector(".partnerShip4")!.innerHTML = PartnerShip4.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default partnerShip4;
