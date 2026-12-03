export async function getThemeService(db) {
    return await db.getFirstAsync( // retrieve first single setting record
        `
        SELECT * FROM app_settings
        WHERE id=1
        `
    );
}

export async function updateThemeService(db, theme) {
    await db.runAsync(
        `
        UPDATE app_settings
        SET motivation_messege = ?,
            background_image = ?,
            greeting_color = ?,
            daily_tasks_color = ?,
            fav_category_color = ?
        WHERE id = 1
        `,
        [
            theme.motivation_messege,
            theme.background_image,
            theme.greeting_color,
            theme.daily_tasks_color,
            theme.fav_category_color,
        ]
    );
}