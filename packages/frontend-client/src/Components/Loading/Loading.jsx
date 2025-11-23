import "./Loading.css";

export default function Loading() {
  return (
    <div className="loading-screen">
      <div className="loading-sun-wrapper">
        <img
          src="/images/loading/sol_loadingA.png"
          alt="Sol base"
          className="sol-base"
        />
        <img
          src="/images/loading/sol_loadingB.png"
          alt="Sol girando"
          className="sol-girando"
        />
      </div>
      <p>Cargando productos...</p>
    </div>
  );
}
