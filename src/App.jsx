import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import userImg from "./images/user1.jpg";
import userImg2 from "./images/user2.jpeg";
import userImg3 from "./images/user3.jpeg";
import Card from "./components/card.jsx";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="parent">
        <Card
          user="Dheeraj Singh"
          Account_based="India"
          Join_Year={2021}
          userPic={userImg}
        />
        <Card
          user="Jasnoor Singh"
          Account_based="India"
          Join_Year={2023}
          userPic={userImg2}
        />
        <Card
          user="Sawan Singh"
          Account_based="England"
          Join_Year={2022}
          userPic={userImg3}
        />
        <Card
          user="Dheeraj Singh"
          Account_based="India"
          Join_Year={2021}
          userPic={userImg}
        />
        <Card
          user="Sawan Singh"
          Account_based="England"
          Join_Year={2022}
          userPic={userImg3}
        />
        <Card
          user="Sawan Singh"
          Account_based="England"
          Join_Year={2022}
          userPic={userImg3}
        />
      </div>
    </>
  );
}

export default App;

// props (short for properties) are used to pass data from one component to another, mainly from parent component to child component
// Props are read-only inputs that allow components to receive data from their parent component.
