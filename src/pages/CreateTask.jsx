import { Field, Form, Formik } from "formik";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTask } from "../features/taskSlice";

const CreateTask = () => {
  const employee = useSelector((state) => state.employee);

  console.log(employee);

  const dispatch = useDispatch();

  const handleTask = (values) => {
    const task = {
      ...values,
      assignTo: Number(values.assignTo),
    };
    dispatch(createTask(task));
  };

  return (
    <>
      <div className="flex justify-center items-center h-full">
        <Formik
          initialValues={{
            titel: "",
            description: "",
            assignTo: "",
            status: "",
            iamge: null,
          }}
          onSubmit={(values, { resetForm }) => {
            console.log(values);

            handleTask(values);
            resetForm();
          }}
        >
          {({ setFieldValue }) => (
            <Form className="bg-blue-300 w-100 p-5 gap-5 flex flex-col">
              <div className="flex justify-between">
                <label htmlFor="">Title</label>
                <Field name="titel" className="border" />
              </div>
              <div className="flex justify-between">
                <label htmlFor="">Description</label>
                <Field name="description" className="border" />
              </div>
              <div className="flex justify-between">
                <label htmlFor="">Assign to</label>
                <Field as="select" name="assignTo" className="border w-44">
                  <option value="">Select employee</option>

                  {employee.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </Field>
              </div>
              <div className="flex justify-between">
                <label htmlFor="">Status</label>
                <Field as="select" name="status" className="border w-44">
                  <option value="">Select Status</option>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </Field>
              </div>
              <div className="flex justify-between">
                <label htmlFor="">Upload Image</label>
                <input
                  type="file"
                  name="image"
                  className="border w-44"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    const reader = new FileReader();

                    reader.onloadend = () => {
                      setFieldValue("image", reader.result);
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </div>
              <div>
                <button type="submit">Add</button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default CreateTask;
