import { Button } from "@/components/ui/button";
import React from "react";
import { ModeToggle } from "@/components/mode-toggle";

const page = () => {
  return (
    <div>
      <Button>Click me</Button>
      <ModeToggle />
    </div>
  );
};

export default page;
