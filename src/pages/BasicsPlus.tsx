import SortableList from "../components/SortableList/SortableList";
import Clock from "../components/Clock/Clock";
import Preloader from "../components/Preloader/Preloader";
import ThemeSelector from "../components/ThemeSelector/ThemeSelector";

function BasicsPlus() {
  return (
    <>
      <SortableList />
      <Clock />
      <Preloader />
      <ThemeSelector/>
    </>
  );
}

export default BasicsPlus;
