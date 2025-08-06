import React from "react";
import Home from "./components/home/Home";
import { Route, Routes } from "react-router-dom";
import Header from "./components/layout/header/Header";

const App = () => {
  const s = [
    {
      id: 1,
      p: "/",
      e: <Home />,
    },
  ];

  return (
    <div className="App">
        <Header />
      <Routes>
        {s.map((el) => (
          <Route key={el.id} path={el.p} element={el.e} />
        ))}
      </Routes>
    </div>
  );
};

export default App;
