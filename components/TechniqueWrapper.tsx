import React, { useState } from "react";
import { View } from "react-native";
import { TechniqueComplete } from "./ui/TechniqueComplete";
import { TechniqueIntro } from "./ui/TechniqueIntro";

interface TechniqueWrapperProps {
  title: string;
  description?: string;
  onComplete: () => void;
  children: (finish: () => void) => React.ReactNode;
}

export const TechniqueWrapper: React.FC<TechniqueWrapperProps> = ({
  title,
  description,
  onComplete,
  children,
}) => {
  const [state, setState] = useState<"intro" | "running" | "done">("intro");

  if (state === "intro") {
    return (
      <TechniqueIntro
        title={title}
        description={description}
        onStart={() => setState("running")}
      />
    );
  }

  if (state === "done") {
    return (
      <TechniqueComplete
        onRestart={() => setState("intro")}
        onExit={onComplete}
      />
    );
  }

  return <View>{children(() => setState("done"))}</View>;
};
