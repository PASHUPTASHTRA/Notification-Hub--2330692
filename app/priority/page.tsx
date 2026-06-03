'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Slider,
  Paper,
  Grid,
  AppBar,
  Toolbar,
  Button,
  IconButton,
} from '@mui/material';
import { Star as StarIcon, ArrowBack as ArrowBackIcon, TrendingUp as TrendingIcon } from '@mui/icons-material';
import Link from 'next/link';
import NotificationList from '@/components/NotificationList';
import { useNotifications } from '@/hooks/useNotifications';
import { Notification } from '@/types/notification';

export default function PriorityPage() {
  const [topN, setTopN] = useState(5);
  const [localNotificationType, setLocalNotificationType] = useState<'Event' | 'Result' | 'Placement' | ''>('');
  
  const {
    notifications,
    loading,
    error,
    viewedNotifications,
    markAsViewed,
    refetch,
  } = useNotifications(100, localNotificationType);

  // Calculate priority scores
  const getPriorityScore = (notification: Notification, isNew: boolean): number => {
    const timestamp = new Date(notification.Timestamp).getTime();
    const now = new Date().getTime();
    const ageInHours = (now - timestamp) / (1000 * 60 * 60);
    
    let score = isNew ? 100 : 0;
    score += Math.max(0, 100 - ageInHours * 10);
    return Math.round(score);
  };

  const priorityNotifications = useMemo(() => {
    const withScores = notifications.map(notification => ({
      notification,
      score: getPriorityScore(notification, !viewedNotifications.has(notification.ID))
    }));
    
    const sorted = [...withScores].sort((a, b) => b.score - a.score);
    const top = sorted.slice(0, topN);
    
    return {
      notifications: top.map(item => item.notification),
      scores: new Map(top.map(item => [item.notification.ID, item.score])),
      topId: top.length > 0 ? top[0].notification.ID : null
    };
  }, [notifications, viewedNotifications, topN]);

  useEffect(() => {
    refetch();
  }, [localNotificationType, refetch]);

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ backgroundColor: 'white', color: 'primary.main', borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar>
          <IconButton component={Link} href="/notifications" edge="start" sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <StarIcon sx={{ mr: 2, color: '#ffc107' }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Priority Notifications
          </Typography>
          <Button component={Link} href="/notifications" color="inherit">
            View All
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            <StarIcon sx={{ fontSize: 32, verticalAlign: 'middle', mr: 1, color: '#ffc107' }} />
            Priority Notifications
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your most important notifications, prioritized by urgency and relevance
          </Typography>
        </Box>

        {/* Controls */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography gutterBottom>
                Number of notifications to display: {topN}
              </Typography>
              <Slider
                value={topN}
                onChange={(e, value) => setTopN(value as number)}
                min={1}
                max={20}
                marks
                valueLabelDisplay="auto"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth size="small">
                <InputLabel>Filter by Type</InputLabel>
                <Select
                  value={localNotificationType}
                  onChange={(e) => setLocalNotificationType(e.target.value as any)}
                  label="Filter by Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="Event">Event</MenuItem>
                  <MenuItem value="Result">Result</MenuItem>
                  <MenuItem value="Placement">Placement</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Priority Insights */}
        <Paper sx={{ p: 3, mb: 4, bgcolor: '#fff3e0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <TrendingIcon color="primary" />
            <Typography variant="h6">Priority Insights</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            • Notifications are prioritized based on recency and read status
            <br />
            • Unread notifications appear at the top
            <br />
            • Recent notifications get higher priority scores
          </Typography>
        </Paper>

        {/* Priority Notifications List */}
        <NotificationList
          notifications={priorityNotifications.notifications}
          loading={loading}
          error={error}
          viewedNotifications={viewedNotifications}
          onMarkAsViewed={markAsViewed}
          priorityScores={priorityNotifications.scores}
          topPriorityId={priorityNotifications.topId}
        />

        {/* Summary Stats */}
        {!loading && notifications.length > 0 && (
          <Paper sx={{ p: 3, mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Showing top {priorityNotifications.notifications.length} out of {notifications.length} notifications
              <br />
              {notifications.filter(n => !viewedNotifications.has(n.ID)).length} unread notifications remaining
            </Typography>
          </Paper>
        )}
      </Container>
    </>
  );
}