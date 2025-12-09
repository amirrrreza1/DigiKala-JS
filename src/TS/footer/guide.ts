import data from "../../DataBase/db.json";
import { GuideType } from "../global";

const guide = async (): Promise<void> => {
  try {
    const guideData = data.guide as GuideType[];
    const items = guideData.map((item: GuideType) => {
      return `<a class="text-[#82858B]" href="${item.href}">
          ${item.text}
        </a>`;
    });

    document.querySelector(".guide")!.innerHTML = items.join("");
    document.querySelector(".guidemobile")!.innerHTML = items.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default guide;
