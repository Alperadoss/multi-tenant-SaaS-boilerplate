import AdminPanel from "../home/AdminPanel";

const AdminView = () => {
  return (
    <main className="flex-1 p-4 overflow-auto">
      <div className="max-w-7xl mx-auto">
        <AdminPanel />
      </div>
    </main>
  );
};

export default AdminView;
