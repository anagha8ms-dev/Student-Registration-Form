
function StudentDetails({ submittedStudent }) {
  return (
    <>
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
    </>
  );
}

export default StudentDetails;
