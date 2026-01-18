function SlangList({ slangs, setSlangs }) {
  const likeHandler = async (id) => {
    const res = await fetch(
      `${process.env.REACT_APP_API}/api/slang/${id}/like`,
      { method: "PUT" }
    );
    const updated = await res.json();

    setSlangs((prev) =>
      prev.map((s) => (s._id === updated._id ? updated : s))
    );
  };

  const deleteHandler = async (id) => {
    await fetch(`${process.env.REACT_APP_API}/api/slang/${id}`, {
      method: "DELETE",
    });
    setSlangs((prev) => prev.filter((s) => s._id !== id));
  };

  return (
    <div className="slang-grid">
      {slangs.map((s) => (
        <div className="slang-card" key={s._id}>

          <div className="card-header">
            <div className="title"> 
              <h3>{s.word}</h3>
            </div>

            <div className="likes" onClick={() => likeHandler(s._id)}>
              ❤️ {s.likes}
            </div>
          </div>
          
          <span className="category">{s.category}</span>

          <p className="meaning">{s.meaning}</p>

          <div className="example">
            “{s.example}”
          </div>


          <button className="delete-btn" onClick={() => deleteHandler(s._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default SlangList;
