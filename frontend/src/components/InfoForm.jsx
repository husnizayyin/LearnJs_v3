import React, { useState } from 'react';
import { api } from '../api';
import { motion } from 'framer-motion';
import { Check, Trash2 } from 'lucide-react';

export default function InfoForm() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    age: '',
    message: '',
    gender: ''
  });
  const [feedback, setFeedback] = useState('');
  const [display, setDisplay] = useState({
    fullName: 'empty',
    email: 'empty',
    age: 'empty',
    message: 'empty',
    gender: 'empty'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleUpdate = async () => {
    // Frontend validation
    if (!form.fullName || !form.email || !form.age || !form.message || !form.gender) {
      setFeedback('Please recheck your fields!');
      return;
    }
    try {
      setLoading(true);
      const res = await api.post('/update', form);
      setFeedback(res.data.message || 'Updated!');
      if (res.data.message === 'Updated!') setDisplay(form);
    } catch (err) {
      console.error(err);
      setFeedback(err.response?.data?.message || 'Please recheck your fields!');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      const res = await api.delete('/delete');
      setFeedback(res.data.message || 'No Data');
      setDisplay({
        fullName: 'empty',
        email: 'empty',
        age: 'empty',
        message: 'empty',
        gender: 'empty'
      });
    } catch (err) {
      console.error(err);
      setFeedback('Error deleting data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="card bg-base-100 shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Update Info</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} className="input input-bordered w-full" />
            <input name="email" placeholder="Email Address" type="email" value={form.email} onChange={handleChange} className="input input-bordered w-full" />
            <input name="age" placeholder="Age" type="number" value={form.age} onChange={handleChange} className="input input-bordered w-full" />
            <div className="flex items-center gap-2">
              <label className="label cursor-pointer">
                <input type="radio" name="gender" value="Male" onChange={handleChange} className="radio radio-primary mr-2" />
                <span className="label-text">Male</span>
              </label>
              <label className="label cursor-pointer">
                <input type="radio" name="gender" value="Female" onChange={handleChange} className="radio radio-primary mr-2" />
                <span className="label-text">Female</span>
              </label>
            </div>
          </div>

          <textarea name="message" placeholder="Long Message" value={form.message} onChange={handleChange} className="textarea textarea-bordered w-full mt-3" rows="5"></textarea>

          <div className="flex gap-3 mt-4">
            <button onClick={handleUpdate} className={`btn btn-primary ${loading ? 'loading' : ''}`}><Check size={16} className="mr-2"/> Update</button>
            <button onClick={handleDelete} className="btn btn-ghost btn-error"><Trash2 size={16} className="mr-2"/> Delete</button>
            <div className="ml-auto text-sm text-muted">{feedback}</div>
          </div>
        </div>
      </div>

      <aside>
        <div className="card bg-base-100 shadow p-6 sticky top-6">
          <h3 className="text-lg font-semibold mb-3">My Info</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="font-medium">Full Name:</span> <span className="ml-2">{display.fullName}</span></li>
            <li><span className="font-medium">Email:</span> <span className="ml-2">{display.email}</span></li>
            <li><span className="font-medium">Age:</span> <span className="ml-2">{display.age}</span></li>
            <li><span className="font-medium">Long Message:</span> <span className="ml-2">{display.message}</span></li>
            <li><span className="font-medium">Gender:</span> <span className="ml-2">{display.gender}</span></li>
          </ul>
        </div>
      </aside>
    </motion.div>
  );
}
