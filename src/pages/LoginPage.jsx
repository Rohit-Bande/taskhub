import { ErrorMessage, Field, Form, Formik } from "formik";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";

const admin = {
  email: "admin@gmail.com",
  password: "Admin@123",
  role: "admin",
};

const LoginPage = () => {
  const employees = useSelector((state) => state.employee);

  const validationSchema = yup.object({
    email: yup
      .string()
      .required("Email is required")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email formate",
      ),
    password: yup
      .string()
      .required("Password is required")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/,
        "a minimum of 8 characters, at least one uppercase letter, one lowercase letter, one digit, and one special character.",
      ),
  });

  const navigate = useNavigate();

  const handleSubmit = (values) => {
    console.log("Employees:", employees);
    console.log("Login values:", values);

    if (admin.email === values.email && admin.password === values.password) {
      localStorage.setItem("user", JSON.stringify(admin));
      navigate("/admin/dashboard");
      return;
    }

    const employee = employees?.find(
      (emp) => emp.email === values.email && emp.password === values.password,
    );

    if (!employee) {
      toast.error("Invalid user credentials");
      return;
    }

    localStorage.setItem("user", JSON.stringify(employee));
    navigate("/employee/dashboard");
  };

  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <Formik
          initialValues={{ email: "", password: "" }}
          onSubmit={(values, { resetForm }) => {
            handleSubmit(values);
            resetForm();
          }}
          validationSchema={validationSchema}
        >
          <Form className="bg-blue-400 p-10 w-100 flex flex-col gap-5">
            <div className="flex justify-between">
              <label htmlFor="">Email</label>
              <Field name="email" className="border" />
            </div>
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500"
            />
            <div className="flex justify-between">
              <label htmlFor="">Password</label>
              <Field name="password" className="border" />
            </div>
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500"
            />
            <div>
              <button type="submit">Login</button>
            </div>
          </Form>
        </Formik>
      </div>
    </>
  );
};

export default LoginPage;
