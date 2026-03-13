import { Field, Form, Formik } from "formik";
import React from "react";
import { useDispatch } from "react-redux";
import { getTask, updateTask } from "../../features/taskSlice";

const ModelPopup = ({ userDetail, setIsShow }) => {
  const dispatch = useDispatch();

  const handleSubmit = async (value) => {
    setIsShow(false);

    try {
      await dispatch(
        updateTask({ id: userDetail.id, status: value.status }),
      ).unwrap();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div
        className="fixed bg-black/50 z-[999] inset-0 flex justify-center items-center"
        onClick={() => setIsShow(false)}
      >
        <div
          className="bg-white w-240 rounded-xl p-10 h-130"
          onClick={(e) => e.stopPropagation()}
        >
          <h1>Title: {userDetail.titel}</h1>
          <hr className="my-5" />
          <div className="h-70 overflow-y-auto">
            Description: {userDetail.description}
            <h1>
              <img src={userDetail.image} alt="" />
            </h1>
          </div>
          <hr className="my-5" />

          <Formik
            initialValues={{ status: userDetail.status || "" }}
            onSubmit={(value, { resetForm }) => {
              handleSubmit(value);
              resetForm();
            }}
            enableReinitialize
          >
            <Form>
              <div>
                <label htmlFor="">Status: </label>
                <Field as="select" name="status">
                  <option value="todo">Todo</option>
                  <option value="in-progress">in-progress</option>
                  <option value="completed">completed</option>
                </Field>
              </div>
              <div>
                <button type="submit" className="bg-gray-300 px-3 rounded mt-3">
                  Submit
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </>
  );
};

export default ModelPopup;
