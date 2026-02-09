import { useState, useRef } from "react";

export default function Player() {
  const input = useRef();
  const [userName, setUserName] = useState("");

  const handleSetName = function () {
    setUserName(input.current.value);
    input.current.value = "";
  };
  return (
    <section id="player">
      <h2>Welcome {userName === "" ? "unknown entity" : userName}</h2>
      <p>
        <input ref={input} type="text" />
        <button onClick={handleSetName}>Set Name</button>
      </p>
    </section>
  );
}
