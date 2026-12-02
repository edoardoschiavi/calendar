export async function getStudents(
  apiBase
) {
  const response = await fetch(
    `${apiBase}/users/users`
  );

  if (!response.ok) {
    throw new Error();
  }

  const body = await response.json();

  return body.data || [];
}

export async function addStudent(
  apiBase,
  student
) {
  const response = await fetch(
    `${apiBase}/users/add`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(student),
    }
  );

  if (!response.ok) {
    throw new Error();
  }

  return response.json();
}