
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";


function Home1() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-4">Home Component</h2>

      <p className="text-lg">
        Current Theme:
        <span className="font-semibold ml-2">
          {theme}
        </span>
      </p>
    </div>
  );
}

export default Home1;