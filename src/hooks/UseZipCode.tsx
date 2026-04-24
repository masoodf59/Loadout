import React, { createContext, useContext, useState } from "react";

interface ZipCodeData {
  zipCode: string;
  lat: string | null;
  lng: string | null;
  distance: number | "";
}

interface ZipCodeContextType {
  zipCodeData: string | null;
  zipLocationData: ZipCodeData | null;
  setZipCode: (zip: string | null) => void;
  setZipLocationData: (data: ZipCodeData | null) => void;
  clearZipStates: () => void;
}

const ZipCodeContext = createContext<ZipCodeContextType | undefined>(undefined);
export const ZipCodeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [zipCodeData, setZipCode] = useState<string | null>(null);
  const [zipLocationData, setZipLocationData] = useState<ZipCodeData | null>(
    null
  );
  const clearZipStates = () => {
    setZipCode(null);
    setZipLocationData(null);
  };

  return (
    <ZipCodeContext.Provider
      value={{
        zipCodeData,
        zipLocationData,
        setZipCode,
        setZipLocationData,
        clearZipStates,
      }}
    >
      {children}
    </ZipCodeContext.Provider>
  );
};

export const useZipCode = (): ZipCodeContextType => {
  const context = useContext(ZipCodeContext);
  if (!context) {
    throw new Error("useZipCode must be used within a ZipCodeProvider");
  }
  return context;
};
