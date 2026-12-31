import React from "react";

const UserCard = ({ user }) => {
  const { firstName, lastName, photoUrl, about, age, gender } = user || {};
  console.log("User data in UserCard:", user); // Log the user data for debugging
  return (
    <div className="card bg-base-300 w-96 shadow-sm">
      <figure className="px-2 pt-2">
        <img
          src={
            photoUrl ||
            "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          }
          alt="user-avatar"
          className="rounded-xl"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">
          {firstName} {lastName}
        </h2>
        <span className="text-sm text-gray-700">
          {age}, {gender}
        </span>
        <p>{about}</p>
        <div className="card-actions">
          <button className="btn btn-secondary">ignore</button>
          <button className="btn btn-primary">Interested</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
