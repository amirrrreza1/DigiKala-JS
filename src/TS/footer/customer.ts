import data from "../../DataBase/db.json";
import { CustomerType } from "../global";

const customer = async (): Promise<void> => {
  try {
    const customerData = data.customer as CustomerType[];
    const items = customerData.map((item: CustomerType) => {
      return `<a class="text-[#82858B]" href="${item.href}">
          ${item.text}
        </a>`;
    });

    document.querySelector(".customer")!.innerHTML = items.join("");
    document.querySelector(".customerMobile")!.innerHTML = items.join("");
  } catch (error) {
    console.log((error as Error).message);
  }
};

export default customer;
