
function StudentForm({ form, handleChange, handleSubmit }) {
  return (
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
  );
}

export default StudentForm;
