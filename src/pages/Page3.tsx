import Accordion from "../components/Accordion/Accordion";
import FlashCards from "../components/FlashCards/FlashCards";
import CurrencyConverter from "../components/CurrencyConverter/CurrencyConverter";
import GetGeolocation from "../components/GetGeolocation/GetGeolocation";
import BankAccount from "../components/BackAccount/BackAccount";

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

function Page3() {
  return (
    <>
      <div>
        <Accordion data={faqs} />
      </div>
      <div>
        <FlashCards />
      </div>
      <div>
        <CurrencyConverter />
      </div>
      <div>
        <GetGeolocation />
      </div>
      <div>
        <BankAccount />
      </div>
    </>
  );
}

export default Page3;
