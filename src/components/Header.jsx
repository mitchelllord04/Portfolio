import NavBar from "./NavBar";

function Header() {
  return (
    <header className="fixed-top">
      <div className="bg-black text-white px-4 py-3">
        <div className="d-flex align-items-center justify-content-between">
          <h1 className="mb-0 py-2">Mitchell Lord</h1>
          <NavBar />
        </div>
      </div>
    </header>
  );
}

export default Header;
