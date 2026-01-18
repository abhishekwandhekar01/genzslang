import { useEffect, useState } from "react";
import SlangForm from "./components/SlangForm";
import SlangList from "./components/SlangList";
import "./styles.css";

function App() {
  const [slangs, setSlangs] = useState([]);
  const [search, setSearch] = useState("");
  const [externalResult, setExternalResult] = useState(null);

  // fetch local slangs
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API}/api/slang`)
      .then((res) => res.json())
      .then((data) => setSlangs(data))
      .catch(console.error);
  }, []);

  // 🔍 filter local slangs
  const filteredSlangs = slangs.filter((s) => {
    const word = s.word || "";
    const meaning = s.meaning || "";

    return (
      word.toLowerCase().includes(search.toLowerCase()) ||
      meaning.toLowerCase().includes(search.toLowerCase())
    );
  });

  // 🌐 Urban Dictionary fallback
  useEffect(() => {
    if (!search) {
      setExternalResult(null);
      return;
    }

    // if found locally, don't call external API
    const foundLocally = slangs.some(
      (s) => s.word?.toLowerCase() === search.toLowerCase()
    );

    if (foundLocally) {
      setExternalResult(null);
      return;
    }

    fetch(`https://api.urbandictionary.com/v0/define?term=${search}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.list && data.list.length > 0) {
          setExternalResult(data.list[0]);
        } else {
          setExternalResult(null);
        }
      })
      .catch(() => setExternalResult(null));
  }, [search, slangs]);

  return (
    <div className="app">
      {/* HERO */}
      <h2>GenZ Slangpedia</h2>

      {/* SEARCH */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search slang... (try 'slay' or 'bussin')"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="sparkle">✨</span>
      </div>
      
      {/* ADD SLANG */}
      <SlangForm setSlangs={setSlangs} />
      {externalResult && (
        <div className="external-card">
          <h3>🔎 External result</h3>

          <b>{externalResult.word}</b>

          <p
            dangerouslySetInnerHTML={{
              __html: externalResult.definition,
            }}
          />

          <div className="example">
            “{externalResult.example}”
          </div>
        </div>
      )}
      <br></br>
      {/* LOCAL RESULTS */}
      <SlangList slangs={filteredSlangs} setSlangs={setSlangs} />

      {/* 🌐 EXTERNAL RESULT */}
      
    </div>
  );
}

export default App;
