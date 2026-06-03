'use client';
import { Box, Typography, Alert, alpha, Fade } from '@mui/material';
import { NotificationsOff as EmptyIcon, CloudOff as ErrorIcon } from '@mui/icons-material';
import NotificationCard from './NotificationCard';
import Loading from './Loading';
import { Notification } from '@/types/notification';

interface NotificationListProps {
  notifications: Notification[];
  loading: boolean;
  error: string | null;
  viewedNotifications: Set<string>;
  onMarkAsViewed: (id: string) => void;
  priorityScores?: Map<string, number>;
  topPriorityId?: string | null;
}

export default function NotificationList({ 
  notifications, 
  loading, 
  error, 
  viewedNotifications, 
  onMarkAsViewed,
  priorityScores,
  topPriorityId
}: NotificationListProps) {
  if (loading) return <Loading />;
  
  if (error) {
    return (
      <Fade in={true}>
        <Alert 
          severity="error" 
          icon={<ErrorIcon />}
          sx={{ 
            borderRadius: '16px',
            alignItems: 'center',
            '& .MuiAlert-message': { width: '100%' }
          }}
        >
          <Typography variant="subtitle1" fontWeight={600}>Connection Error</Typography>
          <Typography variant="body2">{error}</Typography>
        </Alert>
      </Fade>
    );
  }
  
  if (notifications.length === 0) {
    return (
      <Fade in={true}>
        <Box sx={{ 
          textAlign: 'center', 
          py: 8,
          px: 4,
          bgcolor: alpha('#6366f1', 0.02),
          borderRadius: '24px',
          border: '1px solid rgba(99, 102, 241, 0.1)',
        }}>
          <Box sx={{ 
            width: 80, 
            height: 80, 
            borderRadius: '50%', 
            bgcolor: alpha('#6366f1', 0.1),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}>
            <EmptyIcon sx={{ fontSize: 40, color: '#6366f1' }} />
          </Box>
          <Typography variant="h6" color="text.secondary" fontWeight={600} gutterBottom>
            No Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            You're all caught up! Check back later for updates.
          </Typography>
        </Box>
      </Fade>
    );
  }
  
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          Showing {notifications.length} notification{notifications.length !== 1 ? 's' : ''}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Click on any notification to mark as read
        </Typography>
      </Box>
      
      {notifications.map((notification, index) => (
        <Fade in={true} key={notification.ID} style={{ transitionDelay: `${index * 50}ms` }}>
          <Box>
            <NotificationCard
              notification={notification}
              isViewed={viewedNotifications.has(notification.ID)}
              priorityScore={priorityScores?.get(notification.ID)}
              isTopPriority={topPriorityId === notification.ID}
              onClick={() => onMarkAsViewed(notification.ID)}
            />
          </Box>
        </Fade>
      ))}
    </Box>
  );
}