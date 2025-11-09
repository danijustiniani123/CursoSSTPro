import React, { useState } from "react";
import CourseShell from "../../../components/Layout/CourseShell";
import Screen01 from "./screen-01";
import Screen02 from "./screen-02";
import Screen03 from "./screen-03";
import Screen04 from "./screen-04";
import Screen05 from "./screen-05";
import Screen06 from "./screen-06";
import Screen07 from "./screen-07";
import Screen08 from "./screen-08";
import { sp } from "../../../config/pnpConfig";

export default function Escaleras01() {
  const [currentScreen, setCurrentScreen] = useState(1);

  const handleStart = () => setCurrentScreen(2);
  const handleNext = () => setCurrentScreen((prev) => prev + 1);
  const handleBack = () => setCurrentScreen((prev) => Math.max(1, prev - 1));

  const renderScreen = () => {
    switch (currentScreen) {
      case 1:
        return <Screen01 onStart={handleStart} />;
      case 2:
        return <Screen02 onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Screen03 onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <Screen04 onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <Screen05 onNext={handleNext} onBack={handleBack} />;
      case 6:
        return <Screen06 onNext={handleNext} onBack={handleBack} />;
      case 7:
        return <Screen07 cursoID={1} onBack={handleBack} onNext={handleNext} />;
      default:
        return <Screen01 onStart={handleStart} />;
        case 8:
  return (
    <Screen08
      cursoID={1}
      onBack={handleBack}
      onNext={handleNext}
      usuarioEmail={"usuario1@dominio.com"} // reemplazar por email real
    />
  );
    }
  };

  return <CourseShell>{renderScreen()}</CourseShell>;
}