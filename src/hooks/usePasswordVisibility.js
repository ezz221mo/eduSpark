import { useState } from "react";

export const usePasswordVisibility = () => {
  const [visibleFields, setVisibleFields] = useState({});

  const toggleVisibility = (fieldName) => {
    setVisibleFields((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName],
    }));
  };

  const isVisible = (fieldName) => {
    return !!visibleFields[fieldName];
  };

  return {
    isVisible,
    toggleVisibility,
  };
};