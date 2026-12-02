import toast from "react-hot-toast";
const showToast = (message, bgColor) => {
  toast(message, {
    style: {
      background: bgColor,
      color: "#ffffff",
      fontWeight: "600",
      borderRadius: "8px",
      padding: "12px 16px",
    },
  });
};

export { showToast };
