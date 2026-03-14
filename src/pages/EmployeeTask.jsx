import React, { useState } from "react";
import { useSelector } from "react-redux";
import ModelPopup from "./users/ModelPopup";

const EmployeeTask = () => {
  const { totalTask } = useSelector((state) => state.taskhub);
  const employee = useSelector((state) => state.employee);
  const [openModel, setOpenModel] = useState(false);
  const [currentTask, setCurrentTask] = useState();

  const groupedTask = () => {
    const result = {};

    totalTask.forEach((task) => {
      const empId = task.assignTo;

      if (!result[empId]) {
        result[empId] = [];
      }

      result[empId].push(task);
    });

    return result;
  };

  return (
    <div className="mt-20 p-5 lg:w-[100%] space-y-10">
      {Object.entries(groupedTask()).map(([empId, empList]) => {
        const empName =
          employee.find((emp) => emp.id === Number(empId))?.name || "Unknown";

        return (
          <div key={empId}>
            <h2 className="text-xl font-bold mb-3">{empName}</h2>

            <div className="overflow-x-auto">
              <table className="table-fixed border-collapse min-w-[700px] border w-full text-left">
                <thead className="bg-gray-400">
                  <tr>
                    <th className="border p-1 w-15">ID</th>
                    <th className="border p-1">Title</th>
                    <th className="border p-1">Description</th>
                    <th className="border p-1">Image</th>
                    <th className="border p-1">Detail</th>
                  </tr>
                </thead>

                <tbody>
                  {empList.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-100">
                      <td className="border p-1">{task.id}</td>
                      <td className="border p-1">{task.titel}</td>

                      <td className="border p-1 truncate">
                        {task.description}
                      </td>

                      <td className="border p-1">
                        {task.image ? (
                          <img
                            src={task.image}
                            alt="task"
                            className="w-8 h-8 object-cover rounded"
                          />
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td className="border p-1">
                        <button
                          onClick={() => {
                            setOpenModel(true);
                            setCurrentTask(task);
                          }}
                          className="bg-blue-400 px-2 rounded"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}

      {openModel && (
        <ModelPopup userDetail={currentTask} setIsShow={setOpenModel} />
      )}
    </div>
  );
};

export default EmployeeTask;
