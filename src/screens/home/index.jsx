import Cookies from "js-cookie";

export const Home = () => {
  return (
    <div
      onClick={() => {
        const userObject = { isAuthenticated: false };
        localStorage.setItem("user", JSON.stringify(userObject));
        localStorage.setItem("user", JSON.stringify(userObject));
        Cookies.set("user", JSON.stringify(userObject));
      }}
      className="flex justify-center items-center h-full max-h-full bg-center w-full bg-amber-600"
    >
      Home
    </div>
  );
};
