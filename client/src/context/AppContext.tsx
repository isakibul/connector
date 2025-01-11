"use client";

import React, { createContext, ReactNode, useState } from "react";

export interface AppContextValue {
  involvement: string;
  setInvolvement: React.Dispatch<React.SetStateAction<string>>;
  otherInvolvementText: string;
  setOtherInvolvementText: React.Dispatch<React.SetStateAction<string>>;
  otherSpecialty: string;
  setOtherSpecialty: React.Dispatch<React.SetStateAction<string>>;
  otherSpecialtyIncluded: boolean;
  setOtherSpecialtyIncluded: React.Dispatch<React.SetStateAction<boolean>>;
}

const MyContext = createContext<AppContextValue>({
  involvement: "",
  setInvolvement: () => {},
  otherInvolvementText: "",
  setOtherInvolvementText: () => {},
  otherSpecialty: "",
  setOtherSpecialty: () => {},
  otherSpecialtyIncluded: false,
  setOtherSpecialtyIncluded: () => {},
});

const MyProvider = ({ children }: { children: ReactNode }) => {
  const [involvement, setInvolvement] = useState<string>("");
  const [otherInvolvementText, setOtherInvolvementText] = useState<string>("");
  const [otherSpecialty, setOtherSpecialty] = useState<string>("");
  const [otherSpecialtyIncluded, setOtherSpecialtyIncluded] =
    useState<boolean>(false);

  return (
    <MyContext.Provider
      value={{
        involvement,
        setInvolvement,
        otherInvolvementText,
        setOtherInvolvementText,
        otherSpecialty,
        setOtherSpecialty,
        otherSpecialtyIncluded,
        setOtherSpecialtyIncluded,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export { MyProvider, MyContext };
