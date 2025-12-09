import data from "../../DataBase/db.json";
import { WithDigikalaType } from "../global";

const withDigikala = async (): Promise<void> => {
  try {
    const withDigikalaData = data.withDigikala as WithDigikalaType[];
    const items = withDigikalaData.map((item: WithDigikalaType) => {
      return `<a class="text-[#82858B]" href="${item.href}">
          ${item.text}
        </a>`;
    });

    document.querySelector(".withDigikala")!.innerHTML = items.join("");
    document.querySelector(".withDigikalaMobile")!.innerHTML = items.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default withDigikala;
