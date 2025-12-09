import data from "../../DataBase/db.json";
import { FeaturesType } from "../global";

const features = async (): Promise<void> => {
  try {
    const featuresData = data.features as FeaturesType[];
    const items = featuresData.map((item: FeaturesType) => {
      return `<div class="w-[20%] flex flex-col justify-center items-center">
                <img src="${item.src}" alt="${item.alt}">
                <div class="text-black/70 text-[13px]">${item.text}</div>
            </div>`;
    });

    document.querySelector(".features")!.innerHTML = items.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default features;
