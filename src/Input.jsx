import React, { useEffect, useState } from "react";

const Input = () => {
  const [val, setVal] = useState("");

  const changeName = (e) => {
    setVal(e.target.value);
  };
  return (
    <div>
      <input
        onChange={(e) => {
          changeName(e);
        }}
        type="text"
        name=""
        id=""
      />
      <h1>Value of the Label = {val}</h1>
    </div>
  );
};

export default Input;
