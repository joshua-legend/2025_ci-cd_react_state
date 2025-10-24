import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
const EyeChanger = () => {
  const [isEyeOff, setIsEyeOff] = useState(false);
  return <>{isEyeOff ? <Eye onClick={() => setIsEyeOff((prev) => !prev)} /> : <EyeOff onClick={() => setIsEyeOff((prev) => !prev)} />}</>;
};

export default EyeChanger;
