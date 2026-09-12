import { useState } from "react";
import { API } from "./api";
import Checkbox from "../UIKit/common/Checkbox/Checkbox";
import Button from "../UIKit/common/Button/Button";

export const Request = () => {
  const [checked, setChecked] = useState<boolean>(false);
  const [data, setData] = useState<string>("");

  const sendRequest = () => {
    API.auth(checked)
      .then(response => {
        console.log(response);
        setData(response.data.errorText)
      })
      .catch(error => {
        console.log({ ...error });
        console.log(error.response ? error.response.data.errorText : error.message);
        setData(error.response ? error.response.data.errorText : error.message);
      });
  };

  return (
    <div>
      <Checkbox
        checked={checked}
        onChangeChecked={setChecked}
      >
        Success
      </Checkbox>
      <Button onClick={sendRequest}>
        Send request
      </Button>
      <div>
        Response data: {data}
      </div>
    </div>
  );
};
