import React from "react";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <div className="mt-16">
        <div>
          {user.role === "admin" ? (
            <div>
              <h1>Email: {user.email}</h1>
            </div>
          ) : (
            <div>
              <h1>Email: {user.email}</h1>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Profile;
