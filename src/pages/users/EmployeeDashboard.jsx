import React, { useState } from "react";
import { useSelector } from "react-redux";
import ModelPopup from "./ModelPopup";

const EmployeeDashboard = () => {
  const employee = JSON.parse(localStorage.getItem("user"));
  const { totalTask } = useSelector((state) => state.taskhub);

  const [isShow, setIsShow] = useState(false);
  const [userDetail, setUserDetail] = useState();

  const myTasks = totalTask.filter(
    (task) => Number(task.assignTo) === employee.id,
  );

  return (
    <>
      <div className="flex justify-center mt-20">
        <div className="grid grid-cols-1 md:gird-cols-2 lg:grid-cols-3 gap-5 w-[80%] my-10 ">
          {myTasks.map((item, index) => (
            <div key={item.id} className=" p-5 rounded-xl shadow-xl bg-white">
              <h1>{index + 1}</h1>
              <h1>Title: {item.titel}</h1>
              <div className="flex gap-2">
                <span>Description:</span>
                <h1 className="truncate">{item.description}</h1>
              </div>

              <h1>Status: {item.status}</h1>
              <div>
                <button
                  onClick={() => {
                    (setIsShow(true), setUserDetail(item));
                  }}
                  className="bg-gray-300 px-3 rounded my-2"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isShow && <ModelPopup userDetail={userDetail} setIsShow={setIsShow} />}
    </>
  );
};

export default EmployeeDashboard;
