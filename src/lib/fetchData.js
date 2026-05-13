
export const getDestinationsData = async () => {
  try {
    const res = await fetch("http://localhost:5000/destinations");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return [];
  }
};

export const getDestinationById = async (id) => {
  try {
    const res = await fetch(`http://localhost:5000/destinations/${id}`);  
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching destination:", error);
    return null;
  }
};

export const updatedDestination = async (id, updatedData) => {
  try {
    const res = await fetch(`http://localhost:5000/destinations/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error updating destination:", error);
    return null;
  }
};