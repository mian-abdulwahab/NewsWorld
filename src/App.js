import "./App.css";
import NavBar from "./components/NavBar";
import React, { Component } from "react";
import News from "./components/News";
import LoadingBar from "react-top-loading-bar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default class App extends Component {
  apiKey = process.env.REACT_APP_NEWS_API;
  pageSize = 6;
  state = {
    progress: 0,
  };
  setProgress = (progress) => {
    this.setState({ progress: progress });
  }
  constructor() {
    super();
    this.state = {
      mode: "light",
    };
  }
  toggleMode = () => {
    if (this.state.mode === "light") {
      this.setState({ mode: "dark" });
      document.body.style.backgroundColor = "#000007";
      document.body.style.color = "white";
    } else {
      this.setState({ mode: "light" });
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  };
  render() {
    return (
      <>
        <Router>
          <div>
            <NavBar mode={this.state.mode} toggleMode={this.toggleMode} />
            <LoadingBar
              height={3}
              color="#f11946"
              progress={this.state.progress}
            />
            {/* <News pageSize={this.pageSize} country="us" category="technology" /> */}
            <Routes>
              <Route
                exact
                path="/"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="general"
                    pageSize={this.pageSize}
                    category="general"
                  />
                }
              />
              <Route
                exact
                path="/business"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="business"
                    pageSize={this.pageSize}
                    category="business"
                  />
                }
              />
              <Route
                exact
                path="/entertainment"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="entertainment"
                    pageSize={this.pageSize}
                    category="entertainment"
                  />
                }
              />
              <Route
                exact
                path="/health"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="health"
                    pageSize={this.pageSize}
                    category="health"
                  />
                }
              />
              <Route
                exact
                path="/science"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="science"
                    pageSize={this.pageSize}
                    category="science"
                  />
                }
              />
              <Route
                exact
                path="/sports"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="sports"
                    pageSize={this.pageSize}
                    category="sports"
                  />
                }
              />
              <Route
                exact
                path="/technology"
                element={
                  <News
                    setProgress={this.setProgress}
                    apiKey={this.apiKey}
                    key="technology"
                    pageSize={this.pageSize}
                    category="technology"
                  />
                }
              />
            </Routes>
          </div>
        </Router>
      </>
    );
  }
}
