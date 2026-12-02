import { openDB } from "idb";

const dbPromise = openDB("collegeComplaintDB", 2, {
  upgrade(db, oldVersion) {
    if (!db.objectStoreNames.contains("complaints")) {
      db.createObjectStore("complaints", {
        keyPath: "_id",
      });
    }

    if (db.objectStoreNames.contains("pendingActions")) {
      db.deleteObjectStore("pendingActions");
    }

    db.createObjectStore("pendingActions", {
      keyPath: "id",
      autoIncrement: true,
    });
  },
});

// Save multiple complaints
export const saveComplaints = async (complaints) => {
  const db = await dbPromise;
  const tx = db.transaction("complaints", "readwrite");

  for (const complaint of complaints) {
    await tx.store.put(complaint);
  }

  await tx.done;
};

// Get locally saved complaints
export const getComplaints = async () => {
  const db = await dbPromise;
  return await db.getAll("complaints");
};

// Save one complaint
export const saveComplaint = async (complaint) => {
  const db = await dbPromise;
  await db.put("complaints", complaint);
};

// Add pending action
export const addPendingAction = async (action) => {
  const db = await dbPromise;

  await db.add("pendingActions", action);
};

// Get pending actions
export const getPendingActions = async () => {
  const db = await dbPromise;
  return await db.getAll("pendingActions");
};

// Delete completed action
export const deletePendingAction = async (id) => {
  const db = await dbPromise;
  await db.delete("pendingActions", id);
};

// Delete locally saved complaint
export const deleteSavedComplaint = async (id) => {
  const db = await dbPromise;
  await db.delete("complaints", id);
};

// Apply pending actions
export const applyPendingActions = async (complaints) => {
  const actions = await getPendingActions();

  let updatedComplaints = [...complaints];

  for (const action of actions) {
    if (action.type === "UPDATE") {
      updatedComplaints = updatedComplaints.map((item) =>
        item._id === action.complaintId
          ? { ...item, status: action.status }
          : item
      );
    }

    if (action.type === "DELETE") {
      updatedComplaints = updatedComplaints.filter(
        (item) => item._id !== action.complaintId
      );
    }
  }

  return updatedComplaints;
};

// Synchronize pending actions with backend
export const syncPendingActions = async (API) => {
  const actions = await getPendingActions();

  for (const action of actions) {
    try {
      let response;

      if (action.type === "UPDATE") {
        response = await fetch(`${API}/${action.complaintId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: action.status,
          }),
        });
      }

      if (action.type === "DELETE") {
        response = await fetch(`${API}/${action.complaintId}`, {
          method: "DELETE",
        });
      }

      if (!response || !response.ok) {
        break;
      }

      if (action.type === "UPDATE") {
        const result = await response.json();
        await saveComplaint(result.complaint);
      }

      if (action.type === "DELETE") {
        await deleteSavedComplaint(action.complaintId);
      }

      await deletePendingAction(action.id);

    } catch (error) {
      console.log("Synchronization waiting:", error.message);
      break;
    }
  }
};