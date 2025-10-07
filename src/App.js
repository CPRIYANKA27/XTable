import React, { useState } from "react";

function App() {
  const [data, setData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" },
  ]);

  // ✅ Sort by Date (latest first; if same date → higher views first)
  const sortByDate = () => {
    const sortedData = [...data].sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      if (dateA.getTime() === dateB.getTime()) {
        return b.views - a.views; // same date → sort by views descending
      }
      return dateB - dateA; // latest first
    });
    setData(sortedData);
  };

  // ✅ Sort by Views (highest first; if same views → latest date first)
  const sortByViews = () => {
    const sortedData = [...data].sort((a, b) => {
      if (a.views === b.views) {
        return new Date(b.date) - new Date(a.date); // same views → latest first
      }
      return b.views - a.views; // higher views first
    });
    setData(sortedData);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Date and Views Table</h1>

      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={sortByDate}
          style={{ marginRight: "10px", padding: "6px 12px" }}
        >
          Sort by Date
        </button>
        <button onClick={sortByViews} style={{ padding: "6px 12px" }}>
          Sort by Views
        </button>
      </div>

      <table
        border="1"
        cellPadding="8"
        style={{
          margin: "0 auto",
          borderCollapse: "collapse",
          minWidth: "400px",
        }}
      >
        <thead style={{ backgroundColor: "#f2f2f2" }}>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.views}</td>
              <td>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
