import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTask } from "../../features/taskSlice";
import { useNavigate, useParams } from "react-router-dom";

const AdminDashboard = () => {
  const { totalTask, loading, error } = useSelector((state) => state.taskhub);
  const employee = useSelector((state) => state.employee);

  console.log(totalTask);

  const dispatch = useDispatch();
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    dispatch(getTask());
  }, [dispatch]);

  useEffect(() => {
    if (filled < 100 && loading) {
      const timer = setTimeout(() => setFilled((prev) => prev + 5), 50);

      return () => clearTimeout(timer);
    }
  }, [loading, filled]);

  const statusColor = {
    todo: "bg-blue-300",
    "in-progress": "bg-red-400",
    completed: "bg-green-400",
  };

  if (loading)
    return (
      <div className="w-100 h-5">
        <div
          style={{
            height: "100%",
            width: `${filled}%`,
            backgroundColor: "pink",
            transition: "width .5s",
          }}
        ></div>
        <span className="progressPerce">{filled}%</span>
      </div>
    );
  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="flex flex-col w-full mt-20 p-5 ">
        <h1 className="text-center">Admin dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10 pb-10 justify-items-center">
          {totalTask.map((item) => (
            <div
              key={item.id}
              className="px-4 py-1 leading-8 w-75 md:w-80 lg:w-60 rounded-xl shadow-xl bg-white"
            >
              <h1>{item.id}</h1>
              <h1>Title: {item.titel}</h1>
              <h1 className="truncate">Description: {item.description}</h1>
              <h1 className={`${statusColor[item.status]} w-40 rounded px-2`}>
                Status: {item.status}
              </h1>
              <h1 className="flex gap-2">
                Assign to:
                <p>
                  {employee.find((e) => e.id === Number(item.assignTo))?.name ||
                    "unknown"}
                </p>
              </h1>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
