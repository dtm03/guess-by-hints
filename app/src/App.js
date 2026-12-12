import { Fragment } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./screens/HomePage";
import GameScreen from "./screens/GameScreen";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/movie"
            element={
              <Fragment key="movie">
                <GameScreen mode="movie" />
              </Fragment>
            }
          />
          <Route
            path="/book"
            element={
              <Fragment key="book">
                <GameScreen mode="book" />
              </Fragment>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
