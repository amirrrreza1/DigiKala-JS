import data from "../../DataBase/db.json";
import { MainSliderType } from "../global";

const mainSlider = async (): Promise<void> => {
  try {
    const mainSliderData = data.mainSlider as MainSliderType[];
    const pages = mainSliderData.map((item: MainSliderType) => {
      return `<swiper-slide><img class="rounded-[20px] lg:rounded-none" src="${item.src}" alt=""></swiper-slide>`;
    });

    document.querySelector(".mainSlider")!.innerHTML = pages.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default mainSlider;
