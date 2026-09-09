import {useDispatch, useSelector} from "react-redux";
import type { AppStateType } from "../../store/store";
import { changeThemeAC } from "./bll/themeReducer";
import Select from "../UIKit/common/Select/Select";
import s from "./ThemeSelector.module.css";

const themes = ["light", "dark", "red", "some"];

function ThemeSelector() {
  const theme = useSelector<AppStateType, string>(state => state.theme);
  const dispatch = useDispatch();
  const onChangeCallback = (theme: string) => {
    dispatch(changeThemeAC(theme));
  };

  return (
    <div className={s[theme]}>
      <hr/>
      <div>
        <Select
          value={theme}
          options={themes}
          onChangeOption={onChangeCallback}
        />
      </div>
      <span className={s[theme + '-text']}>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium aperiam repellendus nihil modi obcaecati. Sed maiores, repellat facere in provident nostrum, possimus aliquid saepe laborum sunt illum explicabo cupiditate harum.
      </span>
      <hr/>
    </div>
  );
}

export default ThemeSelector;
