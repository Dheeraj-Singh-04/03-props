import React from "react";
const card = (props) => {
  return (
    <div className="card">
      <img src={props.userPic} alt="User" />
      <h3>User:{props.user}</h3>
      <h5>Country:{props.Account_based}</h5>
      <h5>Join Year:{props.Join_Year}</h5>
      <p>
        About: Lorem ipsum dolor, sit amet consectetur adipisicing elit.
        Perferendis sint hic earum in.
      </p>
      <button>View Profile</button>
    </div>
  );
};
export default card;
