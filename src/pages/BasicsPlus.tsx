import SortableList from "../components/SortableList/SortableList";
import Clock from "../components/Clock/Clock";
import Preloader from "../components/Preloader/Preloader";
import ThemeSelector from "../components/ThemeSelector/ThemeSelector";
import { Request } from "../components/Request/Request";
import Accordion from "../components/Accordion/Accordion";
import FlashCards from "../components/FlashCards/FlashCards";
import CurrencyConverter from "../components/CurrencyConverter/CurrencyConverter";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.",
  },
  {
    title: "How long do I have to return my chair?",
    text: "Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.",
  },
  {
    title: "Do you ship to countries outside the EU?",
    text: "Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!",
  },
];

function BasicsPlus() {
  return (
    <>
      <SortableList />
      <Clock />
      <Preloader />
      <ThemeSelector />
      <Request />
      <div>
        <Accordion data={faqs} />
      </div>
      <div>
        <FlashCards />
      </div>
      <div>
        <CurrencyConverter />
      </div>
    </>
  );
}

export default BasicsPlus;
