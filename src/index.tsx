import { createCliRenderer } from "@opentui/core";
import { createRoot, useKeyboard } from "@opentui/react";
import { useState } from "react";

function App() {
  const [bool, setBool] = useState(false);

  useKeyboard(key => {
    if (key.name == "t") return setBool(v => !v);
  })

  if (!bool) return <box alignItems="center"><text fg="blue">My in the center!</text></box>;

  return <box><text fg="red">Why am I aligned to the right?</text></box>;
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
