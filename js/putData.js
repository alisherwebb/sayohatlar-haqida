const URL = "https://json-api.uz/api/project/tours/tours";

const putData = async (id, obj) => {
  let data = null;
  let error = null;
  try {
    let response = await fetch(URL + "/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify(obj),
    });
    if (!response.ok) {
      throw new Error("Xatolik bor: " + response.status);
    }
    let result = await response.json();
    data = result;
  } catch (err) {
    error = err.message;
  }
  return { data, error };
};

export default putData;
