import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    gender: ""
  });

  const [submittedStudent, setSubmittedStudent] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedStudent({ ...form });
  };

  return (
    <div className="min-h-screen bg-[#080D0A] flex justify-center items-center p-6">

      <div className="w-full max-w-lg bg-[#121A15] p-8 rounded-2xl shadow-2xl border border-[#244B32]">

        {/* Heading */}
        <div className="text-center mb-8">

    

          <h1 className="text-3xl font-bold text-[#4ADE80] mb-3">
            Student Registration Form
          </h1>

          <p className="text-gray-400">
            Enter your details to register
          </p>

          <div className="w-16 h-1 bg-[#22C55E] rounded-full mx-auto mt-4"></div>

        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Student Name */}
          <div>
            <label className="block text-[#86EFAC] font-semibold mb-2">
              Student Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-[#080D0A] border border-[#315B3D] text-white placeholder-gray-500 focus:outline-none focus:border-[#4ADE80] focus:ring-2 focus:ring-green-900 transition"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#86EFAC] font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-[#080D0A] border border-[#315B3D] text-white placeholder-gray-500 focus:outline-none focus:border-[#4ADE80] focus:ring-2 focus:ring-green-900 transition"
              required
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-[#86EFAC] font-semibold mb-2">
              Age
            </label>

            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter your age"
              min="1"
              className="w-full p-3 rounded-lg bg-[#080D0A] border border-[#315B3D] text-white placeholder-gray-500 focus:outline-none focus:border-[#4ADE80] focus:ring-2 focus:ring-green-900 transition"
              required
            />
          </div>

          {/* Course */}
          <div>
            <label className="block text-[#86EFAC] font-semibold mb-2">
              Course
            </label>

            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#080D0A] border border-[#315B3D] text-white focus:outline-none focus:border-[#4ADE80] transition"
              required
            >
              <option value="">Select Course</option>
              <option value="MERN">MERN</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[#86EFAC] font-semibold mb-3">
              Gender
            </label>

            <div className="flex gap-8 text-white">

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={form.gender === "Male"}
                  onChange={handleChange}
                  required
                  className="accent-[#22C55E] w-4 h-4"
                />
                Male
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={form.gender === "Female"}
                  onChange={handleChange}
                  className="accent-[#22C55E] w-4 h-4"
                />
                Female
              </label>

            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-[#07110A] font-bold py-3 rounded-lg transition duration-300 shadow-lg shadow-green-900/20"
          >
            Submit Student
          </button>

        </form>

        {/* Submitted Student Details */}
        {submittedStudent && (

          <div className="mt-8 p-5 bg-[#080D0A] border border-[#22C55E] rounded-xl">

            <h2 className="text-xl font-bold text-[#4ADE80] mb-4">
              Registration Successful!
            </h2>

            <div className="space-y-2 text-gray-200">

              <p>
                <strong className="text-[#86EFAC]">Name:</strong> {submittedStudent.name}
              </p>

              <p>
                <strong className="text-[#86EFAC]">Email:</strong> {submittedStudent.email}
              </p>

              <p>
                <strong className="text-[#86EFAC]">Age:</strong> {submittedStudent.age}
              </p>

              <p>
                <strong className="text-[#86EFAC]">Course:</strong> {submittedStudent.course}
              </p>

              <p>
                <strong className="text-[#86EFAC]">Gender:</strong> {submittedStudent.gender}
              </p>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}

export default App;