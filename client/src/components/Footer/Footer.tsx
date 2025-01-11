import React from "react";

const Footer = (): React.JSX.Element => {
  return (
    <footer className="mt-auto">
      <hr style={{ borderColor: "gray" }} />
      <p className="text-[#333333] font-righteous text-center py-4">
        ConnectPUB &#169; {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
