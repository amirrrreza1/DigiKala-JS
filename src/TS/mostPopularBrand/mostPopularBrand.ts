import data from "../../DataBase/db.json";
import { mostPopularBrandsType } from "../global";

const mostPopularBrands = async () => {
  try {
    const mostPopularBrandsData = data.mostPopularBrands as mostPopularBrandsType[];
    const MostPopularBrandsItem = mostPopularBrandsData.map((item: mostPopularBrandsType) => {
      return `<swiper-slide class="flex justify-center items-center"><img class="w-[150px] h-[120px] py-[10px] px-[20px] object-contain" src="${item.src}" alt="${item.alt}"></swiper-slide>`;
    });

    document.querySelector(".popularBrandsSwiper")!.innerHTML =
      MostPopularBrandsItem.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default mostPopularBrands;
