import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import Loader from "../loader";
import EyeOpen from "../../assets/svg/eyeOpen";
import EyeClose from "../../assets/svg/eyeClose";
import AlertIcon from "../../assets/svg/alertIcon";
import { signIn,userData } from "../../redux/slices/authSlice";
import { loginUser, registerUser } from "../../network/api";
import { showToast } from "../../redux/slices/errorSlice";
import { isLoading } from "../../redux/slices/loadingSlice";

export const SignupForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const passRef = useRef(null);
  const cnfPassRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [accountExist, setAccountExists] = useState(true);
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const loading = useSelector((state) => state.loading?.isLoading);

  const ErrorMessages = {
    REQUIRED_NAME: "Name is required",
    REQUIRED_USERNAME: "Name or Email is required",
    REQUIRED_EMAIL: "Email is required",
    INVALID_EMAIL: "Invalid email format",
    REQUIRED_PASSWORD: "Password is required",
    REQUIRED_CONFIRM_PASSWORD: "Confirm password is required",
    PASSWORDS_NOT_MATCH: "Passwords do not match",
  };

  const validate = () => {
    const newErrors = {
      name: !formData.name
        ? accountExist
          ? ErrorMessages.REQUIRED_USERNAME
          : ErrorMessages.REQUIRED_NAME
        : "",
      email: !formData.email
        ? ErrorMessages.REQUIRED_EMAIL
        : !/^[\w-.]+@[\w-]+\.[a-z]{2,4}$/i.test(formData.email)
        ? ErrorMessages.INVALID_EMAIL
        : "",
      password: !formData.password ? ErrorMessages.REQUIRED_PASSWORD : "",
      confirmPassword: !formData.confirmPassword
        ? ErrorMessages.REQUIRED_CONFIRM_PASSWORD
        : formData.password !== formData.confirmPassword
        ? ErrorMessages.PASSWORDS_NOT_MATCH
        : "",
    };

    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateLogin = () => {
    const newErrors = {};

    if (!/^[\w-.]+@[\w-]+\.[a-z]{2,4}$/i.test(formData.email)) {
      newErrors.email = ErrorMessages.INVALID_EMAIL;
    }

    if (!formData.password) {
      newErrors.password = ErrorMessages.REQUIRED_PASSWORD;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleToggle = (type) => {
    switch (type) {
      case "password":
        setShowPassword((prevState) => ({
          ...prevState,
          password: !prevState.password,
        }));
        setTimeout(() => {
          passRef?.current?.focus();
        }, 0);
        break;

      case "confirmPassword":
        setShowPassword((prevState) => ({
          ...prevState,
          confirmPassword: !prevState.confirmPassword,
        }));
        setTimeout(() => {
          cnfPassRef?.current?.focus();
        }, 0);
        break;

      default:
        console.warn("Invalid type passed to handleToggle");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      dispatch(isLoading(true));
      registerUser(formData.name, formData.email, formData.confirmPassword)
        .then((main) => {
          dispatch(
            showToast({
              message: `${main?.message}, please login`,
              type: "success",
            })
          );
          setAccountExists(true);
          setFormData({
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          setTimeout(() => {
            dispatch(isLoading(false));
          }, 1000);
        })
        .catch((e) => {
          dispatch(
            showToast({
              message: e?.message || "Something went wrong!",
              type: "error",
            })
          );
          dispatch(isLoading(false));
        });
    }
  };

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    if (validateLogin()) {
      const userObject = {
        name: formData.email,
        password: formData.password,
        isAuthenticated: true,
      };
      Cookies.set("user", JSON.stringify(userObject));
      localStorage.setItem("user", JSON.stringify(userObject));
      dispatch(isLoading(true));
      loginUser(formData.email, formData.password)
        .then((main) => {
          if (!main.token) {
            dispatch(
              showToast({
                message: "Something went wrong!",
                type: "error",
              })
            );
          }
          setTimeout(() => {
            navigate("/dashboard");
            dispatch(userData(main.user));
            dispatch(isLoading(false));
            dispatch(signIn(main.token));
          }, 1000);
        })
        .catch((e) => {
          dispatch(
            showToast({
              message: e?.message || "Something went wrong!",
              type: "error",
            })
          );
          dispatch(isLoading(false));
        });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="w-full h-full object-cover brightness-[60%]"
          autoPlay
          muted
          loop
          poster="https://videocdn.cdnpk.net/joy/content/video/free/2022-05/thumbnails/220429_01_Tech%20Companies%202_035_large.jpg"
        >
          <source
            src="https://videocdn.cdnpk.net/joy/content/video/free/2022-05/large_preview/220429_01_Tech%20Companies%202_035.mp4?token=exp=1741375310~acl=/*~hmac=3715394fde1d13a8587876f1e2a0e8ddc7012ca0b0a509ebad0ab2a89c0aa9b8"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80"></div>
      </div>

      <div className="flex justify-center items-center min-h-screen w-full overflow-auto">
        {!accountExist ? (
          <form
            onSubmit={handleSubmit}
            className="p-16 rounded-2xl shadow-lg w-full max-w-md justify-self-center bg-black/40 backdrop-opacity-100"
          >
            <h2 className="text-4xl font-bold mb-8 justify-self-start text-white">
              Sign Up
            </h2>
            <div className="relative mb-6">
              <input
                type="text"
                name="name"
                autoComplete="off"
                value={formData.name}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.name ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Name"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                ${formData.name ? "-translate-y-4 scale-75" : "scale-100"}
                peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Name
              </label>
              {errors.name ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.name}
                  </p>
                </div>
              ) : (
                <br />
              )}
            </div>

            <div className="relative mb-6">
              <input
                type="text"
                name="email"
                autoComplete="off"
                value={formData.email}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.email ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Email"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                ${formData.email ? "-translate-y-4 scale-75" : "scale-100"}
                peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Email
              </label>
              {errors.email ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.email}
                  </p>
                </div>
              ) : (
                <br />
              )}
            </div>

            <div className="relative mb-6">
              <input
                ref={passRef}
                type={showPassword.password ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.password ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Password"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                ${formData.password ? "-translate-y-4 scale-75" : "scale-100"}
                peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Password
              </label>
              <span
                className="absolute right-4 top-1/3 opacity-0 peer-focus:opacity-100 transition-opacity duration-200"
                onClick={() => handleToggle("password")}
              >
                {showPassword.password ? (
                  <EyeOpen height={16} width={16} color="#fff" />
                ) : (
                  <EyeClose height={16} width={16} color="#fff" />
                )}
              </span>
              {errors.password ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.password}
                  </p>
                </div>
              ) : (
                <br />
              )}
            </div>

            <div className="relative mb-6">
              <input
                ref={cnfPassRef}
                type={showPassword.confirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.confirmPassword ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Confirm Password"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                ${
                  formData.confirmPassword
                    ? "-translate-y-4 scale-75"
                    : "scale-100"
                }
                peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Confirm Password
              </label>
              <span
                className="absolute right-4 top-1/3 opacity-0 peer-focus:opacity-100 transition-opacity duration-200"
                onClick={() => handleToggle("confirmPassword")}
              >
                {showPassword.confirmPassword ? (
                  <EyeOpen height={16} width={16} color="#fff" />
                ) : (
                  <EyeClose height={16} width={16} color="#fff" />
                )}
              </span>
              {errors.confirmPassword ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.confirmPassword}
                  </p>
                </div>
              ) : (
                <br />
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white p-2 mb-2 rounded hover:bg-red-700"
            >
              <p className="text-white">Sign Up</p>
            </button>
            <div
              className="flex flex-row"
              onClick={() => {
                setAccountExists(true);
                setFormData({
                  name: "",
                  email: "",
                  password: "",
                  confirmPassword: "",
                });
                setShowPassword({
                  password: false,
                  confirmPassword: false,
                });
                setErrors({});
              }}
            >
              <p className="text-gray-400">Already have an account?</p>
              <a className="pl-1 text-white ">Login</a>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleSubmitLogin}
            className="p-16 rounded-2xl shadow-lg w-full max-w-md justify-self-center bg-black/40 backdrop-opacity-100"
          >
            <h2 className="text-2xl font-bold mb-10 justify-self-start text-white">
              Sign In
            </h2>
            <div className="relative mb-6">
              <input
                type="text"
                name="email"
                autoComplete="off"
                value={formData.email}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.email ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Name"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                ${formData.email ? "-translate-y-4 scale-75" : "scale-100"}
                peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Email address
              </label>
              {errors.email ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.email}
                  </p>
                </div>
              ) : (
                <p className="text-red-500 text-sm mt-5" />
              )}
            </div>

            <div className="relative mb-6">
              <input
                ref={passRef}
                type={showPassword.password ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`block w-full px-4 py-4 pt-6 text-white bg-transparent border ${
                  errors.password ? "border-red-700" : "border-white"
                } rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-white focus:border-white peer`}
                placeholder="Password"
              />
              <label
                className={`absolute left-4 top-5 text-gray-400 pointer-events-none transition-transform duration-200 transform origin-left
                  ${formData.password ? "-translate-y-4 scale-75" : "scale-100"}
                  peer-focus:-translate-y-4 peer-focus:scale-75`}
              >
                Password
              </label>
              <span
                className="absolute right-4 top-7 opacity-0 peer-focus:opacity-100 transition-opacity duration-200"
                onClick={() => handleToggle("password")}
              >
                {showPassword.password ? (
                  <EyeOpen height={16} width={16} color="#fff" />
                ) : (
                  <EyeClose height={16} width={16} color="#fff" />
                )}
              </span>
              {errors.password ? (
                <div className="flex items-center mt-1">
                  <AlertIcon height={16} width={16} color="red" />
                  <p className="text-red-500 text-sm justify-self-start pl-1">
                    {errors.password}
                  </p>
                </div>
              ) : (
                <p className="text-red-500 text-sm mt-5" />
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white p-2 mt-8 mb-2 rounded hover:bg-red-700"
            >
              {loading ? <Loader /> : <p className="text-white">Sign In</p>}
            </button>
            <div
              className="flex flex-row"
              onClick={() => {
                setAccountExists(false);
                setShowPassword({
                  password: false,
                  confirmPassword: false,
                });
                setFormData({
                  name: "",
                  email: "",
                  password: "",
                  confirmPassword: "",
                });
                setErrors({});
              }}
            >
              <p className="text-gray-400">New to here?</p>
              <p className="pl-1 text-white">Sign up now.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};