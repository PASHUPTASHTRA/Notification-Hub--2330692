'use client';
import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Pagination,
  Paper,
  Alert,
} from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import NotificationList from '@/components/NotificationList';
import { useNotifications } from '@/hooks/useNotifications';

export default function NotificationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const {
    notifications,
    loading,
    error,
    page,
    limit,
    notificationType,
    total,
    viewedNotifications,
    usingMockData,
    markAsViewed,
    setPage,
    setLimit,
    setNotificationType,
  } = useNotifications();

  const filteredNotifications = notifications.filter(notification =>
    notification.Message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <Navbar viewedCount={viewedNotifications.size} />
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            All Notifications
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Stay updated with all your notifications
          </Typography>
        </Box>

        {/* Mock Data Warning */}
        {usingMockData && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            ⚠️ Using demonstration data from screenshots. The API requires authorization.
            <br />
            <small>To use live data, add authorization header to the API requests.</small>
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ p: 3, mb: 4 }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField
              placeholder="Search notifications..."
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ flexGrow: 1, minWidth: 200 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }
              }}
            />
            
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Notification Type</InputLabel>
              <Select
                value={notificationType}
                onChange={(e) => setNotificationType(e.target.value as any)}
                label="Notification Type"
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="Event">Event</MenuItem>
                <MenuItem value="Result">Result</MenuItem>
                <MenuItem value="Placement">Placement</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Items per page</InputLabel>
              <Select
                value={limit}
                onChange={(e) => setLimit(e.target.value as number)}
                label="Items per page"
              >
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={20}>20</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Paper>

        <NotificationList
          notifications={filteredNotifications}
          loading={loading}
          error={error}
          viewedNotifications={viewedNotifications}
          onMarkAsViewed={markAsViewed}
        />

        {totalPages > 1 && !loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={(e, value) => setPage(value)}
              color="primary"
              size="large"
            />
          </Box>
        )}
      </Container>
    </>
  );
}