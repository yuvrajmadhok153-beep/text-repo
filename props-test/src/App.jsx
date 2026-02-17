// App.jsx
import React from "react";
import Card from "./assets/card.jsx";

const App = () => {

  return (
    <div className="flex justify-center gap-2 flex-wrap">
      <Card name={"yuvraj"} class={"12th"} rollno={"1"} section={"A"} img={"https://tse2.mm.bing.net/th/id/OIP.-Md_gZlb_Qp3TRCWmHGN4gHaEc?pid=Api&P=0&h=180"} />
      <Card name={"mohit"} class={"12th"} rollno={"2"} section={"B"}  img={"https://tse2.mm.bing.net/th/id/OIP.-Md_gZlb_Qp3TRCWmHGN4gHaEc?pid=Api&P=0&h=180"}/>
      <Card name={"rohit"} class={"12th"} rollno={"3"} section={"C"} img={"https://tse2.mm.bing.net/th/id/OIP.-Md_gZlb_Qp3TRCWmHGN4gHaEc?pid=Api&P=0&h=180"} />
      <Card name={"ram"} class={"12th"} rollno={"4"} section={"D"} img={"https://tse2.mm.bing.net/th/id/OIP.-Md_gZlb_Qp3TRCWmHGN4gHaEc?pid=Api&P=0&h=180"} />
    </div>
  );
};

export default App;
