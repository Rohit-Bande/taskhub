import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTask } from "../../features/taskSlice";

const AdminDashboard = () => {
  const { totalTask, loading, hasMore } = useSelector((state) => state.taskhub);
  const employee = useSelector((state) => state.employee);

  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const observer = useRef(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    console.log("fetch page", page);

    dispatch(getTask(page));
  }, [dispatch, page]);

  const lastTaskRef = (node) => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
          console.log("scroll triger");

          loadingRef.current = true;
          setPage((prev) => prev + 1);
        }
      },
      {
        rootMargin: "10px",
      },
    );

    if (node) observer.current.observe(node);
  };

  useEffect(() => {
    if (!loading) {
      loadingRef.current = false;
    }
  }, [loading]);

  const statusColor = {
    todo: "bg-blue-300",
    "in-progress": "bg-red-400",
    completed: "bg-green-400",
  };

  /* ---------- FIRST PAGE LOADER ---------- */

  if (loading && totalTask.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Loading tasks...
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full mt-20 p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-10 justify-items-center">
        {totalTask.map((item, index) => {
          if (index === totalTask.length - 1) {
            return (
              <div
                ref={lastTaskRef}
                key={item.id}
                className="px-4 py-2 leading-8 h-60 w-80 rounded-xl shadow-xl bg-white"
              >
                <h1>{item.id}</h1>

                <h1>Title: {item.title}</h1>

                <h1 className="truncate">Description: {item.description}</h1>

                <h1 className={`${statusColor[item.status]} w-40 rounded px-2`}>
                  Status: {item.status}
                </h1>

                <h1 className="flex gap-2">
                  Assign to:
                  <p>
                    {employee.find((e) => e.id === Number(item.assignTo))
                      ?.name || "unknown"}
                  </p>
                </h1>
              </div>
            );
          }

          return (
            <div
              key={item.id}
              className="px-4 py-2 leading-8 h-60 w-80 rounded-xl shadow-xl bg-white"
            >
              <h1>{item.id}</h1>

              <h1>Title: {item.title}</h1>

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
          );
        })}
      </div>

      {/* ---------- SCROLL LOADER ---------- */}

      {loading && page > 1 && (
        <div className="text-center text-gray-500 pb-10">
          Loading more tasks...
        </div>
      )}

      {!hasMore && (
        <div className="text-center text-gray-400 pb-10">No more tasks</div>
      )}
    </div>
  );
};

export default AdminDashboard;
