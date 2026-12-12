export async function createSubtask(subtask) {
    
}

export async function updateSubtaskService(db, updatedSubtask, id ) {
        await db.runAsync(
            `UPDATE subtasks
            SET
                title = ?,
                completed = ?,
                updated_at = ?
            WHERE id = ?`,
            updatedSubtask.title,
            updatedSubtask.completed,
            new Date().toISOString(),
            id
        )       
}

