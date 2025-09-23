export function getGreeting() {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) return "Pagi";
    if (hour >= 11 && hour < 15) return "Siang";
    if (hour >= 15 && hour < 18) return "Sore";
    if (hour >= 18 && hour < 4) return "Malam"
    return "Selamat malam";
};
