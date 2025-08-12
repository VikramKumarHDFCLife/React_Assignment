import React from "react";

const Tag = ({ label, color }) => {
  const style = {
    backgroundColor: color,
    color: "white",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "0.8rem",
    display: "inline-block",
    marginRight: "8px",
  };

  return <span style={style}>{label}</span>;
};

export default Tag;
