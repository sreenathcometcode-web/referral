import React, { useState } from "react";

const ReferralSystem: React.FC = () => {
  const [myReferrals, setMyReferrals] = useState<any[]>([]);
  const [formData, setFormData] = useState({ name: "", propertyInterest: "" });

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle referral submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.propertyInterest) return;

    const newReferral = {
      id: myReferrals.length + 1,
      name: formData.name,
      propertyInterest: formData.propertyInterest,
      status: "In Progress",
      reward: 0,
      createdAt: new Date().toISOString(),
    };

    setMyReferrals([newReferral, ...myReferrals]); // add to state
    setFormData({ name: "", propertyInterest: "" }); // clear form
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Referral System</h1>

      {/* Submit Referral Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-lg p-4 mb-6 space-y-3"
      >
        <h2 className="text-lg font-semibold">Submit a Referral</h2>
        <input
          type="text"
          name="name"
          placeholder="Referral Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        />
        <input
          type="text"
          name="propertyInterest"
          placeholder="Property Interest"
          value={formData.propertyInterest}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Submit Referral
        </button>
      </form>

      {/* My Referrals */}
      <div className="bg-white border rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-3">My Referrals</h2>
        {myReferrals.length === 0 ? (
          <p className="text-gray-500">No referrals yet. Submit one above!</p>
        ) : (
          <ul className="space-y-3">
            {myReferrals.map((ref) => (
              <li
                key={ref.id}
                className="border rounded-lg p-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{ref.name}</p>
                  <p className="text-sm text-gray-500">
                    {ref.propertyInterest}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(ref.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">
                    {ref.status}
                  </span>
                  <p className="text-sm">₹{ref.reward}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ReferralSystem;
