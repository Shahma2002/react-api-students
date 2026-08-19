import Navbar from "./Components/Navbar";
import StudentList from "./Components/StudentList";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <StudentList />
      </main>

      <footer>
        <p>© 2026 Student Management System</p>
      </footer>
    </>
  );
}

export default App;