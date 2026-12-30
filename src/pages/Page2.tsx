import SortableList from "../components/SortableList/SortableList";
import Clock from "../components/Clock/Clock";
import Preloader from "../components/Preloader/Preloader";
import ThemeSelector from "../components/ThemeSelector/ThemeSelector";
import { Request } from "../components/Request/Request";

function Page2() {
  return (
    <>
      <SortableList />
      <Clock />
      <Preloader />
      <ThemeSelector />
      <Request />
    </>
  );
}

export default Page2;
