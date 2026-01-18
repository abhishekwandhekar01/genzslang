import { useState } from "react";

function SlangForm({ setSlangs }) {
  const [show, setShow] = useState(false);
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");
  const [category, setCategory] = useState("VIBES");

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!word || !meaning || !example) {
      alert("All fields required");
      return;
    }

    const res = await fetch(`${process.env.REACT_APP_API}/api/slang`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        word,
        meaning,
        example,
        category,
      }),
    });

    const data = await res.json();

    // 🔥 THIS LINE IS CRUCIAL
    setSlangs((prev) => [data, ...prev]);

    // reset
    setWord("");
    setMeaning("");
    setExample("");
    setCategory("VIBES");
    setShow(false);
    console.log(
      `${process.env.REACT_APP_API}/api/slang`
    );

  };

  return (
    <div className="add-slang-wrapper">
      <button className="add-slang-btn" onClick={() => setShow(!show)}>
        + Add Slang
      </button>

      {show && (
        <form className="add-form" onSubmit={submitHandler}>
          <input
            placeholder="Slang word"
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />

          <input
            placeholder="Meaning"
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
          />

          <input
            placeholder="Example usage"
            value={example}
            onChange={(e) => setExample(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="VIBES">Vibes</option>
            <option value="SOCIAL">Social</option>
            <option value="EMOTIONS">Emotions</option>
            <option value="INTERNET">Internet</option>
            <option value="OTHER">Other</option>
          </select>

          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}

export default SlangForm;
