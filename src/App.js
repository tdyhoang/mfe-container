import React, { Suspense } from "react";

const Header = React.lazy(() => import("headerApp/Header"));
const Footer = React.lazy(() => import("footerApp/Footer"));

const App = () => {
  return (
    <div>
      <Suspense>
        <Header />
      </Suspense>
      <main style={{ padding: "2rem", minHeight: "80vh" }}></main>
      <Suspense>
        <Footer />
      </Suspense>
    </div>
  );
};

export default App;
