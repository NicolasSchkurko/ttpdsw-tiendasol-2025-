import Header from "../Components/Headers/Header";
import Footer from "../Components/Footers/Footer";
import { Outlet } from "react-router";
import "./PageDesing.css";

export default function PageDesing({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onClearSearch,
}) {
  return (
    <div
      className="page-layout"
      style={{
        backgroundImage:
          'url("/images/white-background-and-wallpaper-by-crumpled-paper-texture-free-photo.jpg")',
      }}
    >
      <Header
        inputValue={inputValue}
        onInputChange={onInputChange}
        onSearchSubmit={onSearchSubmit}
        onClearSearch={onClearSearch}
      />
      <div className="page-design">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
