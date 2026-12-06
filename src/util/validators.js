export function validateMotivationMessage(message){
    const trimmed = message.trim();
    
    if(!trimmed) return 'Motivation message is required!'
    if(trimmed.length < 3) return 'Message must contain at least 3 characters.';
    if(trimmed > 30) return 'Message cannot exceed 30 characters.'

    return null;
}