import Image from "next/image";
import React from "react";

interface DesktopIconProps {
  // icon: React.ReactNode;
  icon: string;
  label: string;
  onClick?: () => void;
  isSelected?: boolean;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({
  icon,
  label,
  onClick,
  isSelected = false,
}) => {
  return (
    <div
      className={`desktop-icon ${isSelected ? "selected" : ""}`}
      onClick={onClick}
      onDoubleClick={onClick}
    >
      {/* <div className="text-2xl mb-1 flex justify-center">{icon}</div> */}
      <Image src={icon} height={48} width={48} alt={label} />
      <div className="text-xs leading-tight">{label}</div>
    </div>
  );
};
