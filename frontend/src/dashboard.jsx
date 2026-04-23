import GrievanceForm from "./GrievanceForm";
import GrievanceList from "./GrievanceList";

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>

      <GrievanceForm />
      <hr />
      <GrievanceList />
    </div>
  );
}

export default Dashboard;