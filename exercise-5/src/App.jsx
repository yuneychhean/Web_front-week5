import { userData } from "./data";
import Image from "./components/Image";

function App() {
  return (
    <>
      {/* Your code  here */}
      <ul>
        {userData.map((u) => (
          <Image key={u.id} Info={u} />
        ))}
      </ul>
    </>
  );
}

export default App;
