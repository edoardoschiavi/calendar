export async function getLessons(
  apiBase,
  start,
  end
) {
  const response = await fetch(
    `${apiBase}/lessons?start=${encodeURIComponent(
      start
    )}&end=${encodeURIComponent(end)}`
  );

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}`
    );
  }

  const body = await response.json();

  return (body.data || []).map(
    lesson => ({
      ...lesson,
      startTime: new Date(
        lesson.startTime
      ),
      endTime: new Date(
        lesson.endTime
      ),
    })
  );
}

export async function createLesson(
  apiBase,
  payload
) {
  const response = await fetch(
    `${apiBase}/lessons/add`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    throw new Error();
  }

  return response.json();
}

export async function confirmLesson(
  apiBase,
  lessonId
) {
  const response = await fetch(
    `${apiBase}/lessons/${lessonId}/confirm`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    throw new Error();
  }
}

export async function deleteLesson(
  apiBase,
  lessonId
) {
  const response = await fetch(
    `${apiBase}/lessons/${lessonId}/delete`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error();
  }
}