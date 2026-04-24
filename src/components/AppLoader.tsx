import { motion } from "framer-motion";

export default function CircularLoader() {
  return (
    <div style={loaderStyle}>
      <motion.div
        style={spinnerStyle}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
    </div>
  );
}

const loaderStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
};

const spinnerStyle = {
  width: 50,
  height: 50,
  border: "6px solid #f3f3f3",
  borderTop: "6px solid #173b6c",
  borderRadius: "50%",
};
