// src/components/AppointmentForm.jsx

export default function AppointmentForm({ formData, setFormData, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form">

      <label>Title</label>
      <input
        type="text"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />

      <label>Type</label>
      <input
        type="text"
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
      />

      <label>Purpose</label>
      <input
        type="text"
        value={formData.purpose}
        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
      />

      <label>Company</label>
      <input
        type="text"
        value={formData.company}
        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
      />

      <label>Person Meeting With</label>
      <input
        type="text"
        value={formData.person}
        onChange={(e) => setFormData({ ...formData, person: e.target.value })}
      />

      <label>Address</label>
      <input
        type="text"
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
      />

      <label>Date & Time</label>
      <input
        type="datetime-local"
        value={formData.datetime}
        onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
      />

      <label>Comments</label>
      <textarea
        value={formData.comments}
        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
      />

      <button type="submit">Save</button>
    </form>
  );
}
