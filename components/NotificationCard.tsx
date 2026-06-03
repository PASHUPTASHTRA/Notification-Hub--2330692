'use client';
import { Card, CardContent, Typography, Chip, Box, IconButton, alpha } from '@mui/material';
import { Star as StarIcon, Visibility as ViewIcon, AccessTime as AccessTimeIcon } from '@mui/icons-material';
import { Notification } from '@/types/notification';
import { useState } from 'react';

interface NotificationCardProps {
  notification: Notification;
  isViewed: boolean;
  priorityScore?: number;
  isTopPriority?: boolean;
  onClick: () => void;
}

export default function NotificationCard({ 
  notification, 
  isViewed, 
  priorityScore, 
  isTopPriority = false,
  onClick 
}: NotificationCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'Result':
        return { color: '#ef4444', bg: '#fee2e2', icon: '📊', label: 'Results' };
      case 'Placement':
        return { color: '#10b981', bg: '#d1fae5', icon: '💼', label: 'Placements' };
      case 'Event':
        return { color: '#3b82f6', bg: '#dbeafe', icon: '🎉', label: 'Events' };
      default:
        return { color: '#6b7280', bg: '#f3f4f6', icon: '📢', label: 'General' };
    }
  };

  const typeConfig = getTypeConfig(notification.Type);
  const timeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hours ago`;
    return `${Math.floor(hours / 24)} days ago`;
  };

  return (
    <Card 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ 
        opacity: isViewed ? 0.85 : 1,
        backgroundColor: isViewed ? '#fafafa' : 'white',
        borderLeft: `4px solid ${typeConfig.color}`,
        transform: isTopPriority ? 'scale(1.02)' : 'scale(1)',
        boxShadow: isTopPriority ? '0 10px 40px rgba(99, 102, 241, 0.15)' : isHovered ? '0 8px 25px rgba(0, 0, 0, 0.1)' : 1,
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        '&::before': isTopPriority ? {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
          pointerEvents: 'none',
        } : {},
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
              <Typography 
                variant="h6" 
                component="div" 
                sx={{ 
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{typeConfig.icon}</span>
                {notification.Message}
              </Typography>
              
              <Chip 
                label={typeConfig.label}
                size="small"
                sx={{ 
                  bgcolor: typeConfig.bg,
                  color: typeConfig.color,
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
              
              {!isViewed && (
                <Chip 
                  label="NEW"
                  size="small"
                  icon={<StarIcon sx={{ fontSize: 14 }} />}
                  sx={{ 
                    bgcolor: '#ec4899',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    '& .MuiChip-icon': { color: 'white', fontSize: 14 },
                  }}
                />
              )}
              
              {priorityScore !== undefined && (
                <Chip 
                  label={`Priority ${priorityScore}`}
                  size="small"
                  variant="outlined"
                  sx={{ 
                    borderColor: '#6366f1',
                    color: '#6366f1',
                    fontWeight: 600,
                  }}
                />
              )}
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: 14, color: '#9ca3af' }} />
                <Typography variant="caption" color="text.secondary">
                  {timeAgo(notification.Timestamp)}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                • {new Date(notification.Timestamp).toLocaleDateString()} at {new Date(notification.Timestamp).toLocaleTimeString()}
              </Typography>
            </Box>
          </Box>
          
          {isHovered && !isViewed && (
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 0.5,
              bgcolor: alpha('#6366f1', 0.1),
              px: 1.5,
              py: 0.5,
              borderRadius: '20px',
            }}>
              <ViewIcon sx={{ fontSize: 14, color: '#6366f1' }} />
              <Typography variant="caption" sx={{ color: '#6366f1', fontWeight: 500 }}>
                Mark as read
              </Typography>
            </Box>
          )}
        </Box>
        
        {isTopPriority && (
          <Box sx={{ 
            mt: 2, 
            pt: 1.5, 
            borderTop: '1px solid rgba(99, 102, 241, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}>
            <StarIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
            <Typography variant="caption" sx={{ color: '#f59e0b', fontWeight: 500 }}>
              Highest Priority Notification
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}