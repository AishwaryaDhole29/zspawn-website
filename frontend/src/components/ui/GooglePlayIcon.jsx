import React from "react";
import { SvgIcon } from "@mui/material";

export default function GooglePlayIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 512 512">
      <path
        fill="#4CAF50"
        d="M48 59.49v393a14.16 14.16 0 0 0 4.39 10.38L260.6 254.64 52.39 49.11A14.16 14.16 0 0 0 48 59.49z"
      />
      <path
        fill="#2196F3"
        d="M342.43 172.81L103.5 36.68C85.39 26.36 65.41 32.3 52.39 49.11l208.21 205.53z"
      />
      <path
        fill="#FFEB3B"
        d="M454.18 236.49l-111.75-63.68-81.83 81.83 81.83 81.83 111.75-63.68c16.5-9.41 16.5-26.89 0-36.3z"
      />
      <path
        fill="#F44336"
        d="M52.39 462.89c13.02 16.81 33 22.75 51.11 12.43l238.93-136.13-81.83-81.83z"
      />
    </SvgIcon>
  );
}
