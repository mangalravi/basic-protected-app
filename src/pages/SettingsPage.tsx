const SettingsPage = () => {
  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Settings</h1>
      <div className="rounded-lg bg-white p-6 shadow">
        <p className="text-gray-600">
          This page is only accessible to <strong>admin</strong> users.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
