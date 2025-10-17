import React from "react";

interface DividerProps {
  /** Type of divider line */
  variant?: "solid" | "dashed" | "dotted" | "double" | "gradient";
  /** Color of the divider */
  color?: string;
  /** Thickness of the divider line */
  thickness?: string;
  /** Optional margin (spacing around divider) */
  margin?: string;
  /** Optional width of divider */
  width?: string;
}

const Divider: React.FC<DividerProps> = ({
  variant = "solid",
  color = "#ccc",
  thickness = "1px",
  margin = "1rem 0",
  width = "100%",
}) => {
  const getStyle = () => {
    switch (variant) {
      case "gradient":
        return {
          background: `linear-gradient(to right, ${color}, transparent)`,
          height: thickness,
          border: "none",
        };
      case "double":
        return {
          borderTop: `${thickness} double ${color}`,
        };
      case "dashed":
        return {
          borderTop: `${thickness} dashed ${color}`,
        };
      case "dotted":
        return {
          borderTop: `${thickness} dotted ${color}`,
        };
      default:
        return {
          borderTop: `${thickness} solid ${color}`,
        };
    }
  };

  return (
    <hr
      style={{
        width,
        margin,
        ...getStyle(),
      }}
    />
  );
};

export default Divider;
