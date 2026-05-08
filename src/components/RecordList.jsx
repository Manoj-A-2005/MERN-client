import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Record = (props) => (
  <tr className="record-row">
    <td className="record-cell">{props.record.name}</td>
    <td className="record-cell">{props.record.position}</td>
    <td className="record-cell">{props.record.level}</td>
    <td className="record-cell">
      <div className="action-group">
        <Link className="action-button" to={`/edit/${props.record._id}`}>
          Edit
        </Link>
        <button
          className="delete-button"
          type="button"
          onClick={() => {
            props.deleteRecord(props.record._id);
          }}
        >
          Delete
        </button>
      </div>
    </td>
  </tr>
);

export default function RecordList() {
  const [records, setRecords] = useState([]);

  // This method fetches the records from the database.
  useEffect(() => {
    async function getRecords() {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5050"}/record/`);
      if (!response.ok) {
        const message = `An error occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const records = await response.json();
      setRecords(records);
    }
    getRecords();
    return;
  }, [records.length]);

  // This method will delete a record
  async function deleteRecord(id) {
    await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5050"}/record/${id}`, {
      method: "DELETE"
    });

    const newRecords = records.filter((el) => el._id !== id);
    setRecords(newRecords);
  }

  // This method will map out the records on the table
  function recordList() {
    return records.map((record) => {
      return (
        <Record
          record={record}
          deleteRecord={() => deleteRecord(record._id)}
          key={record._id}
        />
      );
    });
  }

  // This following section will display the table with the records of individuals.
  return (
    <main className="page-content">
      <section className="hero-card">
        <div className="hero-header">
          <div>
            <h1>Employee Records</h1>
            <p className="hero-subtitle">View and manage your team members in a simple employee database.</p>
          </div>
        </div>
      </section>

      <section className="records-card">
        <table className="records-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Position</th>
              <th>Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>{recordList()}</tbody>
        </table>
      </section>
    </main>
  );
}