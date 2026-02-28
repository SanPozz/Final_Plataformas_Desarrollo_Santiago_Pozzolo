export const getPriorityColor = (priority) => {
    const colors = {
        high: "text-red-600 bg-red-100",
        medium: "text-yellow-600 bg-yellow-100",
        low: "text-green-600 bg-green-100"
    };
    return colors[priority] || "text-gray-600 bg-gray-100";
};

export const getPriorityText = (priority) => {
    const texts = {
        high: "Alta",
        medium: "Media",
        low: "Baja"
    };
    return texts[priority] || "Sin prioridad";
};

export const formatDate = (date, options = {}) => {
    if (!date) return "";
    
    const defaultOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    return new Date(date).toLocaleDateString('es-ES', { ...defaultOptions, ...options });
};
