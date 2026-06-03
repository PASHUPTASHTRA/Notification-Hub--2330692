'use client';
import { AppBar, Toolbar, Typography, Button, Badge, Box, Container, alpha } from '@mui/material';
import { Notifications as NotificationsIcon, Star as StarIcon, Visibility as ViewIcon } from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavbarProps {
  viewedCount?: number;
}

export default function Navbar({ viewedCount = 0 }: NavbarProps) {
  const pathname = usePathname();

  return (
    <AppBar 
      position="sticky" 
      elevation={0} 
      sx={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', py: 1, flexWrap: 'wrap', gap: 2 }}>
          {/* Logo Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
              }}
            >
              <NotificationsIcon sx={{ color: 'white', fontSize: 24 }} />
            </Box>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 800,
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1rem', sm: '1.25rem' },
              }}
            >
              NotificationHub
            </Typography>
          </Box>

          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            {/* All Notifications Button */}
            <Button 
              component={Link} 
              href="/notifications" 
              sx={{ 
                color: pathname === '/notifications' ? '#6366f1' : '#64748b',
                fontWeight: 600,
                fontSize: '0.9rem',
                textTransform: 'none',
                px: 2,
                position: 'relative',
                '&:hover': {
                  backgroundColor: alpha('#6366f1', 0.08),
                  color: '#6366f1',
                },
                ...(pathname === '/notifications' && {
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -1,
                    left: '20%',
                    width: '60%',
                    height: 3,
                    bgcolor: '#6366f1',
                    borderRadius: '2px',
                  }
                })
              }}
            >
              <NotificationsIcon sx={{ mr: 0.5, fontSize: 18 }} />
              All
            </Button>

            {/* Priority Button - HIGHLY VISIBLE */}
            <Button 
              component={Link} 
              href="/priority" 
              variant={pathname === '/priority' ? 'contained' : 'outlined'}
              sx={{ 
                background: pathname === '/priority' 
                  ? 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)'
                  : 'transparent',
                border: '2px solid',
                borderColor: pathname === '/priority' ? 'transparent' : '#f59e0b',
                color: pathname === '/priority' ? 'white' : '#f59e0b',
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'none',
                px: 2.5,
                py: 0.8,
                borderRadius: '30px',
                boxShadow: pathname === '/priority' ? '0 4px 15px rgba(245, 158, 11, 0.3)' : 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(245, 158, 11, 0.4)',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
                  color: 'white',
                  borderColor: 'transparent',
                },
              }}
            >
              <StarIcon sx={{ mr: 0.8, fontSize: 18 }} />
              ⭐ Priority
            </Button>

            {/* Viewed Counter */}
            <Badge 
              badgeContent={viewedCount} 
              color="secondary"
              sx={{ 
                '& .MuiBadge-badge': {
                  fontSize: 11,
                  height: 22,
                  minWidth: 22,
                  borderRadius: 11,
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                }
              }}
            >
              <Box sx={{ 
                width: 40, 
                height: 40, 
                borderRadius: '12px',
                bgcolor: alpha('#6366f1', 0.1),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: alpha('#6366f1', 0.2),
                  transform: 'scale(1.05)',
                },
              }}>
                <ViewIcon sx={{ color: '#6366f1', fontSize: 22 }} />
              </Box>
            </Badge>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}