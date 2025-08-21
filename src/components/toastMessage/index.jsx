import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideToast } from "../../redux/slices/errorSlice";

const ToastMessage = () => {
  const dispatch = useDispatch();
  const { message, isOpen, type } = useSelector((state) => state.error);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(100);

  const memoizedDispatch = useCallback(() => dispatch(hideToast()), [dispatch]);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      setProgress(100);

      const interval = setInterval(() => {
        setProgress((prev) => (prev > 0 ? prev - 1 : 0));
      }, 30);

      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(memoizedDispatch, 500);
        clearInterval(interval);
      }, 3000);

      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
  }, [isOpen, memoizedDispatch]);

  if (!isOpen && !visible) return null;

  const backgroundColor = type === "success" ? "#ffcc00" : "#8b0000";
  const textColor = type === "success" ? "black" : "white";

  return (
    <div>
      <style>
        {`
          @keyframes wobble {
            0% { transform: translateX(0); opacity: 0; }
            15% { transform: translateX(-8px) rotate(-2deg); opacity: 1; }
            30% { transform: translateX(8px) rotate(2deg); }
            45% { transform: translateX(-6px) rotate(-1deg); }
            60% { transform: translateX(6px) rotate(1deg); }
            75% { transform: translateX(-4px) rotate(-0.5deg); }
            100% { transform: translateX(0); }
          }
          @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
          }
        `}
      </style>

      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: backgroundColor,
          color: textColor,
          padding: "12px 20px",
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.5s ease-in-out",
          animation: isOpen
            ? "wobble 0.6s ease-in-out"
            : "fadeOut 0.5s ease-in-out",
          minWidth: "250px",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        {message || ""}

        <div
          style={{
            height: "3px",
            background: textColor,
            width: `${progress}%`,
            transition: "width 0.03s linear",
            position: "absolute",
            bottom: "0",
            left: "0",
            borderRadius: "0 0 10px 10px",
          }}
        />
      </div>
    </div>
  );
};

export default ToastMessage;
