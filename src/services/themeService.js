export async function getThemeService(db) {
    return await db.getFirstASync( // retrieve first single setting record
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
        SET greeting = ?,
            background_image = ?,
            theme_color = ?
        WHERE id = 1
        `,
        [
            theme.greeting,
            theme.background_image,
            theme.theme_color
        ]
    );
}