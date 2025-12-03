import * as React from "react";
import Login from "./Auth/login";
import "./App.css";

interface ComponentNameProps {
  propName: type;
}

const App: React.FC<ComponentNameProps> = ({ propName }) => {
  return (
    <div>
      <Login />
    </div>
  );
};

export default App;
