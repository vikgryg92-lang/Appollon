export const formatTime = (timestamp) => {
  if (!timestamp) return "";
  
  const now = new Date();
  const date = new Date(timestamp);
  const diffInSeconds = Math.floor((now - date) / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  // Less than 1 minute
  if (diffInMinutes < 1) {
    return "now";
  }
  
  // Less than 1 hour
  if (diffInHours < 1) {
    return `${diffInMinutes}m`;
  }
  
  // Less than 24 hours
  if (diffInDays < 1) {
    return `${diffInHours}h`;
  }
  
  // Less than 7 days
  if (diffInDays < 7) {
    return `${diffInDays}d`;
  }
  
  // More than a week, show date
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
};

export const formatMessageTime = (timestamp) => {
  if (!timestamp) return "";
  
  const now = new Date();
  const date = new Date(timestamp);
  const isToday = now.toDateString() === date.toDateString();
  const isYesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toDateString() === date.toDateString();

  if (isToday) {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  }
  
  if (isYesterday) {
    return "yesterday " + date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  }
  
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false
  });
};

export const formatLastSeen = (timestamp, t) => {
  if (!timestamp) return "";
  
  const now = new Date();
  const date = new Date(timestamp);
  const diffInSeconds = Math.floor((now - date) / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  // Less than 1 minute
  if (diffInMinutes < 1) {
    return t("online");
  }
  
  // Less than 1 hour
  if (diffInHours < 1) {
    return `${t("lastSeen")} ${diffInMinutes} ${diffInMinutes === 1 ? "minute" : "minutes"} ago`;
  }
  
  // Less than 24 hours
  if (diffInDays < 1) {
    return `${t("lastSeen")} ${diffInHours} ${diffInHours === 1 ? "hour" : "hours"} ago`;
  }
  
  // More than a day
  return `${t("lastSeen")} ${date.toLocaleDateString()}`;
};