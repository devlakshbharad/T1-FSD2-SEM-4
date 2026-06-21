function S() {

  const students = [
    {
      id: 1,
      name: "abc",
      std: 4
    },
    {
      id: 2,
      name: "xyz",
      std: 3
    },
    {
      id: 3,
      name: "pqr",
      std: 5
    }
  ];

  return (
    <>
      {
        students
          .filter((student) => student.std === 5)
          .map((student) => (
            <div key={student.id}>
              <h2>
                Student Name: {student.name.toUpperCase()}
              </h2>

              <h3>
                Updated Standard: {student.std + 1}
              </h3>
            </div>
          ))
      }
    </>
  );
}

export default S;